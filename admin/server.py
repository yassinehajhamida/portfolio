"""Local editor server for the portfolio.

Run:  python admin/server.py        (or double-click start-admin.bat)
Then: http://127.0.0.1:8765/admin/

It serves the site from this folder and lets the editor page:
  - save content/content.js, content/fr.js, content/ar.js (a backup of the old file goes to admin/backups/)
  - upload files into media/, docs/ or cv/
  - list existing files (for the path pickers)
  - publish: git add, commit and push, only when you click Publish and confirm

It only listens on 127.0.0.1, so nothing outside this computer can reach it.
Standard library only: no install needed.
"""
import json
import os
import re
import subprocess
import sys
import time
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(os.environ.get("PORTFOLIO_ADMIN_PORT", "8765"))
CONTENT_FILES = {"content.js", "fr.js", "ar.js"}
UPLOAD_DIRS = ("media/", "docs/", "cv/")
UPLOAD_EXT = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".mp4", ".webm", ".mov", ".pdf"}
MAX_UPLOAD = 95 * 1024 * 1024  # GitHub refuses files over 100 MB
BACKUPS = os.path.join(ROOT, "admin", "backups")
ALLOWED_HOSTS = {"127.0.0.1:%d" % PORT, "localhost:%d" % PORT}


def safe_path(rel):
    """Return an absolute path inside ROOT for a relative path, or None."""
    rel = (rel or "").replace("\\", "/").lstrip("/")
    if not rel or ".." in rel.split("/"):
        return None
    full = os.path.realpath(os.path.join(ROOT, rel))
    if not full.startswith(os.path.realpath(ROOT) + os.sep):
        return None
    return full


def git(*args):
    p = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")
    return p.returncode, (p.stdout + p.stderr).strip()


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def log_message(self, fmt, *args):
        if "/api/" in (self.path or ""):
            sys.stderr.write("[admin] %s\n" % (fmt % args))

    def end_headers(self):
        # always serve fresh files, so the preview shows the latest save
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    # ---------- helpers ----------
    def host_ok(self):
        return self.headers.get("Host", "") in ALLOWED_HOSTS

    def origin_ok(self):
        origin = self.headers.get("Origin")
        if origin and origin.split("://", 1)[-1] not in ALLOWED_HOSTS:
            return False
        # a custom header forces a CORS preflight, which this server never answers:
        # other websites open in the browser cannot post here
        return self.headers.get("X-Portfolio-Admin") == "1"

    def reply(self, code, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_body(self, limit):
        n = int(self.headers.get("Content-Length") or 0)
        if n > limit:
            raise ValueError("File too large (limit %d MB)" % (limit // (1024 * 1024)))
        return self.rfile.read(n)

    # ---------- GET ----------
    def do_GET(self):
        if not self.host_ok():
            return self.reply(403, {"error": "bad host"})
        url = urlparse(self.path)
        if url.path == "/api/ping":
            return self.reply(200, {"ok": True})
        if url.path == "/api/files":
            out = [n for n in os.listdir(ROOT)
                   if os.path.isfile(os.path.join(ROOT, n)) and os.path.splitext(n)[1].lower() in UPLOAD_EXT]
            for d in UPLOAD_DIRS:
                base = os.path.join(ROOT, d)
                for dirpath, _, names in os.walk(base):
                    for n in names:
                        rel = os.path.relpath(os.path.join(dirpath, n), ROOT).replace("\\", "/")
                        out.append(rel)
            return self.reply(200, {"files": sorted(out)})
        if url.path == "/api/status":
            code, out = git("status", "--short", "--untracked-files=all")
            if code != 0:
                return self.reply(200, {"git": False, "output": out})
            _, branch = git("rev-parse", "--abbrev-ref", "HEAD")
            _, remote = git("remote", "get-url", "origin")
            return self.reply(200, {"git": True, "changes": out, "branch": branch, "remote": remote})
        return super().do_GET()

    # ---------- POST ----------
    def do_POST(self):
        if not self.host_ok() or not self.origin_ok():
            return self.reply(403, {"error": "Refused: requests must come from the editor page."})
        url = urlparse(self.path)
        try:
            if url.path == "/api/save":
                return self.save()
            if url.path == "/api/upload":
                return self.upload(parse_qs(url.query))
            if url.path == "/api/publish":
                return self.publish()
        except ValueError as e:
            return self.reply(400, {"error": str(e)})
        except Exception as e:  # report, don't crash the server
            return self.reply(500, {"error": "%s: %s" % (type(e).__name__, e)})
        return self.reply(404, {"error": "unknown endpoint"})

    def save(self):
        data = json.loads(self.read_body(20 * 1024 * 1024).decode("utf-8"))
        saved = []
        os.makedirs(BACKUPS, exist_ok=True)
        stamp = time.strftime("%Y%m%d-%H%M%S")
        for name, text in (data.get("files") or {}).items():
            if name not in CONTENT_FILES:
                raise ValueError("Not a content file: %s" % name)
            if not isinstance(text, str) or "window.PORTFOLIO" not in text:
                raise ValueError("Refused to save %s: it does not look like a content file" % name)
            target = os.path.join(ROOT, "content", name)
            if os.path.exists(target):
                with open(target, "rb") as f:
                    old = f.read()
                with open(os.path.join(BACKUPS, "%s.%s" % (stamp, name)), "wb") as f:
                    f.write(old)
            tmp = target + ".tmp"
            with open(tmp, "w", encoding="utf-8", newline="\n") as f:
                f.write(text)
            os.replace(tmp, target)
            saved.append(name)
        # keep the 30 most recent backups
        olds = sorted(os.listdir(BACKUPS))
        for n in olds[:-30]:
            os.remove(os.path.join(BACKUPS, n))
        return self.reply(200, {"saved": saved})

    def upload(self, q):
        rel = (q.get("path") or [""])[0].replace("\\", "/").lstrip("/")
        if not rel.startswith(UPLOAD_DIRS):
            raise ValueError("Uploads go into media/, docs/ or cv/ only")
        stem, ext = os.path.splitext(rel)
        ext = ext.lower()
        if ext not in UPLOAD_EXT:
            raise ValueError("File type not allowed: %s" % ext)
        if not re.fullmatch(r"[a-z0-9/_\-.]+", stem.lower()):
            raise ValueError("Use letters, numbers, - and _ in file names")
        full = safe_path(stem + ext)
        if not full:
            raise ValueError("Bad path")
        # never overwrite: add -2, -3 ... if the name is taken
        i = 2
        while os.path.exists(full):
            full = safe_path("%s-%d%s" % (stem, i, ext))
            i += 1
        body = self.read_body(MAX_UPLOAD)
        os.makedirs(os.path.dirname(full), exist_ok=True)
        with open(full, "wb") as f:
            f.write(body)
        return self.reply(200, {"path": os.path.relpath(full, ROOT).replace("\\", "/"), "bytes": len(body)})

    def publish(self):
        data = json.loads(self.read_body(64 * 1024).decode("utf-8") or "{}")
        msg = (data.get("message") or "").strip() or "Update portfolio content"
        log = []
        code, out = git("add", "-A")
        log.append("$ git add -A\n" + out)
        if code != 0:
            return self.reply(200, {"ok": False, "log": "\n".join(log)})
        code, out = git("commit", "-m", msg)
        log.append("$ git commit\n" + out)
        if code != 0 and "nothing to commit" not in out:
            return self.reply(200, {"ok": False, "log": "\n".join(log)})
        code, out = git("push")
        log.append("$ git push\n" + out)
        return self.reply(200, {"ok": code == 0, "log": "\n".join(log)})


def main():
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    url = "http://127.0.0.1:%d/admin/" % PORT
    print("Portfolio editor running at", url)
    print("Site preview at http://127.0.0.1:%d/" % PORT)
    print("Close this window (or press Ctrl+C) to stop it.")
    if "--no-browser" not in sys.argv:
        webbrowser.open(url)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
