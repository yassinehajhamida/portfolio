/* Portfolio editor.
   Reads content/content.js, fr.js and ar.js, lets you edit them in the browser, and saves them
   through admin/server.py (run start-admin.bat). Nothing leaves this computer until you click Publish. */
(function () {
  "use strict";

  var FILES = ["content.js", "fr.js", "ar.js"];
  var LANGS = ["fr", "ar"];
  var LANG_NAME = { en: "English", fr: "French", ar: "Arabic" };
  var ICONS = ["chip", "briefcase", "cap", "pen", "trophy", "fist", "code", "tool", "phone", "globe", "mail", "download", "arrow"];
  // Same in every language (files, links, switches): edited in the English tab only.
  var STRUCT = ["id", "icon", "now", "hidden", "src", "poster", "cover", "url", "file", "image", "type", "img", "link"];
  var PERSON_STRUCT = ["photo", "email", "linkedin", "github", "cv", "name"];
  var PATH_KEYS = ["src", "poster", "cover", "file", "image", "img"];
  var PERSON_PATHS = ["photo", "cv"];
  function isStruct(path, k) { return STRUCT.indexOf(k) >= 0 || (path[0] === "person" && PERSON_STRUCT.indexOf(k) >= 0); }
  function isPath(path, k) { return PATH_KEYS.indexOf(k) >= 0 || (path[0] === "person" && PERSON_PATHS.indexOf(k) >= 0); }
  var LONG_KEYS = ["intro", "lead", "p", "summary", "role", "foldersLead", "status"];
  var SECTIONS = ["work", "journey", "skills", "contact"];
  var LABELS = {
    n: "Number", l: "Label", t: "Title", s: "Small text", h: "Heading", p: "Text", tag: "Tag (dates)",
    now: "Highlight as the current step", big: "Big number", small: "Small text after the number", chips: "Chips",
    eyebrow: "Small title above", lead: "Intro text", pillars: "Columns", steps: "Steps", groups: "Groups", items: "Cards",
    nav: "Menu", heroCv: "Hero: CV button", heroContact: "Hero: contact button", foldersEyebrow: "Folders: small title",
    foldersTitle: "Folders: title", foldersLead: "Folders: intro text", cv: "CV file (PDF)", photo: "Portrait photo",
    linkedin: "LinkedIn URL", github: "GitHub URL", intro: "Intro (hero text)", status: "Status line", img: "Round photo", word: "Word curved under the photo", link: "Opens when clicked (e.g. #/studies/bac)"
  };
  var HOME_SECTIONS = [
    ["stats", "Hero numbers"], ["floatCards", "Floating cards"], ["marquee", "Scrolling words"], ["about", "About"],
    ["journey", "Journey"], ["skills", "Skills"], ["numbers", "In numbers"], ["contact", "Contact"]
  ];

  var S = { base: null, ov: { fr: {}, ar: {} }, heads: {}, saved: {}, lang: "en", sel: { kind: "welcome" }, files: [], server: false };
  // read by assets/js/app.js inside the preview frame
  window.__PORTFOLIO_DRAFT = { get base() { return S.base; }, get i18n() { return S.ov; } };

  /* ---------------- small helpers ---------------- */
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    });
    (kids || []).forEach(function (c) {
      if (c == null || c === false) return;
      e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return e;
  }
  function clone(v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); }
  function getIn(o, p) { for (var i = 0; i < p.length; i++) { if (o == null) return undefined; o = o[p[i]]; } return o; }
  function setIn(o, p, v) {
    for (var i = 0; i < p.length - 1; i++) {
      if (o[p[i]] == null || typeof o[p[i]] !== "object") o[p[i]] = typeof p[i + 1] === "number" ? [] : {};
      o = o[p[i]];
    }
    o[p[p.length - 1]] = v;
  }
  function delIn(o, p) {
    var chain = [o];
    for (var i = 0; i < p.length - 1; i++) { o = o && o[p[i]]; if (o == null) return; chain.push(o); }
    delete o[p[p.length - 1]];
    for (var j = p.length - 2; j >= 0; j--) {
      var c = chain[j + 1];
      if (!Array.isArray(c) && Object.keys(c).length === 0) delete chain[j][p[j]]; else break;
    }
  }
  function slug(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  }
  function label(k) { return LABELS[k] || String(k).replace(/([A-Z])/g, " $1").replace(/^./, function (c) { return c.toUpperCase(); }); }
  function short(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
  function isTr() { return S.lang !== "en"; }
  function ov() { return S.ov[S.lang]; }
  function isLocalPath(v) { return v && !/^(https?:|mailto:|tel:|#)/.test(v); }

  var toastTimer;
  function toast(msg, bad) {
    var t = $("toast");
    t.textContent = msg; t.className = "toast" + (bad ? " bad" : ""); t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, bad ? 6000 : 2800);
  }

  /* ---------------- reading and writing the content files ---------------- */
  var IDENT = /^[A-Za-z_$][\w$]*$/;
  function key(k) { return IDENT.test(k) ? k : JSON.stringify(k); }
  function prim(x) { return x === null || typeof x !== "object"; }
  function ser(v, ind, root) {
    ind = ind || "";
    var ni = ind + "  ";
    if (prim(v)) return JSON.stringify(v);
    if (Array.isArray(v)) {
      if (!v.length) return "[]";
      if (v.every(prim) || v.every(function (x) { return Array.isArray(x) && x.every(prim); })) {
        var one = "[" + v.map(function (x) { return ser(x, ni); }).join(", ") + "]";
        if (one.length + ind.length <= 110) return one;
      }
      return "[\n" + v.map(function (x) { return ni + ser(x, ni); }).join(",\n") + "\n" + ind + "]";
    }
    var ks = Object.keys(v).filter(function (k) { return v[k] !== undefined; });
    if (!ks.length) return "{}";
    if (!root && ks.every(function (k) { return prim(v[k]); })) {
      var line = "{ " + ks.map(function (k) { return key(k) + ": " + ser(v[k]); }).join(", ") + " }";
      if (line.length + ind.length <= 110) return line;
    }
    return "{\n" + ks.map(function (k) { return ni + key(k) + ": " + ser(v[k], ni); }).join(root ? ",\n\n" : ",\n") + "\n" + ind + "}";
  }

  function fileTexts() {
    var I = "window.PORTFOLIO_I18N = window.PORTFOLIO_I18N || {};\n";
    return {
      "content.js": S.heads["content.js"] + "window.PORTFOLIO = " + ser(S.base, "", true) + ";\n",
      "fr.js": S.heads["fr.js"] + I + "window.PORTFOLIO_I18N.fr = " + ser(S.ov.fr, "", true) + ";\n",
      "ar.js": S.heads["ar.js"] + I + "window.PORTFOLIO_I18N.ar = " + ser(S.ov.ar, "", true) + ";\n"
    };
  }

  function loadAll() {
    var w = {};
    return FILES.reduce(function (p, name) {
      return p.then(function () {
        return fetch("../content/" + name + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) {
          if (!r.ok) throw new Error("Cannot read content/" + name);
          return r.text();
        }).then(function (text) {
          var marker = name === "content.js" ? "window.PORTFOLIO =" : "window.PORTFOLIO_I18N =";
          var at = text.indexOf(marker);
          S.heads[name] = at > 0 ? text.slice(0, at) : "";
          new Function("window", text)(w);
        });
      });
    }, Promise.resolve()).then(function () {
      S.base = w.PORTFOLIO;
      var i = w.PORTFOLIO_I18N || {};
      S.ov = { fr: i.fr || {}, ar: i.ar || {} };
      tidy();
      S.saved = fileTexts();
    });
  }

  /* Keep the translations lined up with the English structure:
     arrays in fr/ar replace the English ones whole, so they must have the same length
     and carry the same icons, switches and file paths. */
  function alignArr(oa, ba, fill) {
    while (oa.length < ba.length) oa.push(fill(ba[oa.length]));
    if (oa.length > ba.length) oa.length = ba.length;
  }
  function syncTree(b, o) {
    if (Array.isArray(b) && Array.isArray(o)) {
      alignArr(o, b, clone);
      b.forEach(function (bx, i) {
        if (bx && typeof bx === "object" && !Array.isArray(bx) && o[i] && typeof o[i] === "object") {
          Object.keys(bx).forEach(function (k) {
            if (STRUCT.indexOf(k) >= 0) o[i][k] = clone(bx[k]);
            else if (o[i][k] === undefined) o[i][k] = clone(bx[k]);
          });
          Object.keys(o[i]).forEach(function (k) { if (!(k in bx)) delete o[i][k]; });
        }
        syncTree(bx, o[i]);
      });
    } else if (b && o && typeof b === "object" && typeof o === "object" && !Array.isArray(b)) {
      Object.keys(o).forEach(function (k) { syncTree(b[k], o[k]); });
    }
  }
  function tidy() {
    var ids = {}, fids = {};
    S.base.folders.forEach(function (f) { fids[f.id] = f; (f.items || []).forEach(function (it) { ids[it.id] = it; }); });
    LANGS.forEach(function (l) {
      var o = S.ov[l];
      ["person", "ui", "home"].forEach(function (k) { if (o[k]) syncTree(S.base[k], o[k]); });
      Object.keys(o.folders || {}).forEach(function (id) {
        if (!fids[id]) { delete o.folders[id]; return; }
        var t = o.folders[id].tags;
        if (Array.isArray(t)) alignArr(t, fids[id].tags || [], clone);
      });
      Object.keys(o.items || {}).forEach(function (id) {
        var it = ids[id], t = o.items[id];
        if (!it) { delete o.items[id]; return; }
        [["captions", "media"], ["links", "links"], ["proofs", "proofs"]].forEach(function (m) {
          if (Array.isArray(t[m[0]])) alignArr(t[m[0]], it[m[1]] || [], function () { return ""; });
        });
        ["facts", "body"].forEach(function (k) { if (Array.isArray(t[k])) alignArr(t[k], it[k] || [], clone); });
        if (!Object.keys(t).length) delete o.items[id];
      });
    });
  }

  /* ---------------- change tracking and preview ---------------- */
  var dirtyTimer, sideTimer, pvTimer;
  function isDirty() { var t = fileTexts(); return FILES.some(function (n) { return t[n] !== S.saved[n]; }); }
  function updateDirty() { $("dirty").hidden = !isDirty(); }
  function changed() {
    clearTimeout(dirtyTimer); dirtyTimer = setTimeout(updateDirty, 250);
    clearTimeout(sideTimer); sideTimer = setTimeout(renderSide, 400);
    clearTimeout(pvTimer); pvTimer = setTimeout(function () {
      try { $("preview").contentWindow.location.reload(); } catch (e) {}
    }, 700);
  }
  function routeFor(sel) {
    if (sel.kind === "item") return sel.fid + "/" + sel.id;
    if (sel.kind === "folder") return sel.id;
    if (sel.kind === "ui") return "work";
    if (sel.kind === "home" && SECTIONS.indexOf(sel.key) >= 0) return sel.key;
    return "";
  }
  function siteUrl() { return "../index.html?lang=" + S.lang + "#/" + routeFor(S.sel); }
  function syncPreview() {
    var f = $("preview"), want = siteUrl();
    if (!f.getAttribute("src")) { f.setAttribute("src", want); return; }
    try {
      var loc = f.contentWindow.location;
      if (loc.search.indexOf("lang=" + S.lang) < 0) f.setAttribute("src", want);
      else loc.hash = "#/" + routeFor(S.sel);
    } catch (e) { f.setAttribute("src", want); }
  }

  /* ---------------- lookups ---------------- */
  function folders() { return S.base.folders; }
  function folderIndex(id) { for (var i = 0; i < folders().length; i++) if (folders()[i].id === id) return i; return -1; }
  function allItemIds() { var a = []; folders().forEach(function (f) { (f.items || []).forEach(function (it) { a.push(it.id); }); }); return a; }
  function uniqueId(base, taken) { var id = base || "new", n = 2; while (taken.indexOf(id) >= 0) id = base + "-" + n++; return id; }
  function ovItem(id, create) {
    var o = ov();
    if (!o) return undefined;
    if (create) { o.items = o.items || {}; o.items[id] = o.items[id] || {}; }
    return (o.items || {})[id];
  }
  function pruneOvItem(id) { var o = ov(); if (o.items && o.items[id] && !Object.keys(o.items[id]).length) delete o.items[id]; }

  /* ---------------- sidebar ---------------- */
  function sameSel(a, b) { return a.kind === b.kind && a.key === b.key && a.id === b.id; }
  function navRow(text, sel, opts) {
    opts = opts || {};
    var row = el("div", { class: "nav-row " + (opts.cls || "") + (sameSel(sel, S.sel) ? " on" : "") + (opts.hidden ? " is-hidden" : ""), onclick: function () { select(sel); } }, [
      el("span", { class: "lbl", text: text, title: text }),
      opts.pill || null
    ]);
    if (opts.tools && !isTr()) {
      var t = el("span", { class: "tools" });
      opts.tools.forEach(function (b) {
        t.appendChild(el("button", { title: b[1], text: b[0], onclick: function (e) { e.stopPropagation(); b[2](); } }));
      });
      row.appendChild(t);
    }
    return row;
  }
  function move(arr, i, d) { var j = i + d; if (j < 0 || j >= arr.length) return false; arr.splice(j, 0, arr.splice(i, 1)[0]); return true; }
  function toggleHidden(o) { if (o.hidden) delete o.hidden; else o.hidden = true; }

  function renderSide() {
    var s = $("side"); if (!S.base) return;
    var keep = s.scrollTop;
    s.innerHTML = "";
    s.appendChild(navRow("Start here", { kind: "welcome" }));
    s.appendChild(el("h4", { text: "Site" }));
    s.appendChild(navRow("Profile and contact", { kind: "person" }));
    s.appendChild(navRow("Buttons and labels", { kind: "ui" }));
    s.appendChild(el("h4", { text: "Home page" }));
    HOME_SECTIONS.forEach(function (h) { s.appendChild(navRow(h[1], { kind: "home", key: h[0] })); });
    s.appendChild(el("h4", null, ["Folders", isTr() ? null : el("button", { class: "small", text: "+ Folder", onclick: addFolder })]));
    folders().forEach(function (f, fi) {
      var trMissing = isTr() && !(ov().folders || {})[f.id];
      s.appendChild(navRow(f.title || f.id, { kind: "folder", id: f.id }, {
        cls: "folder", hidden: f.hidden,
        pill: f.hidden ? el("span", { class: "pill hid", text: "hidden" }) : trMissing ? el("span", { class: "pill warn", text: "EN" }) : el("span", { class: "pill", text: String((f.items || []).length) }),
        tools: [
          ["↑", "Move up", function () { if (move(folders(), fi, -1)) { changed(); renderSide(); } }],
          ["↓", "Move down", function () { if (move(folders(), fi, 1)) { changed(); renderSide(); } }],
          [f.hidden ? "◌" : "●", f.hidden ? "Show" : "Hide", function () { toggleHidden(f); changed(); renderSide(); renderEditor(); }]
        ]
      }));
      (f.items || []).forEach(function (it, ii) {
        var miss = isTr() && !ovItem(it.id);
        s.appendChild(navRow(it.title || it.id, { kind: "item", fid: f.id, id: it.id }, {
          cls: "item", hidden: it.hidden,
          pill: it.hidden ? el("span", { class: "pill hid", text: "hidden" }) : miss ? el("span", { class: "pill warn", title: "Not translated yet", text: "EN" }) : null,
          tools: [
            ["↑", "Move up", function () { if (move(f.items, ii, -1)) { changed(); renderSide(); } }],
            ["↓", "Move down", function () { if (move(f.items, ii, 1)) { changed(); renderSide(); } }],
            [it.hidden ? "◌" : "●", it.hidden ? "Show" : "Hide", function () { toggleHidden(it); changed(); renderSide(); renderEditor(); }]
          ]
        }));
      });
      if (!isTr()) s.appendChild(el("div", { class: "nav-add" }, [el("button", { text: "+ New item", onclick: function () { addItem(fi); } })]));
    });
    s.scrollTop = keep;
  }

  function select(sel) {
    S.sel = sel;
    renderSide(); renderEditor(); syncPreview();
    $("editor").scrollTop = 0;
  }

  /* ---------------- adding and deleting ---------------- */
  function addFolder() {
    var title = prompt("Name of the new folder:");
    if (!title) return;
    var id = uniqueId(slug(title), folders().map(function (f) { return f.id; }));
    folders().push({ id: id, title: title, note: "", icon: "chip", tags: [], items: [], hidden: true });
    changed(); select({ kind: "folder", id: id });
    toast("Folder added. It stays hidden until you untick Hidden.");
  }
  function addItem(fi) {
    var title = prompt("Title of the new item:");
    if (!title) return;
    var id = uniqueId(slug(title), allItemIds());
    folders()[fi].items.push({
      id: id, title: title, kind: "", date: "", context: "", cover: "", summary: "", role: "",
      facts: [], body: [], media: [], links: [], proofs: [], hidden: true
    });
    changed(); select({ kind: "item", fid: folders()[fi].id, id: id });
    toast("Item added. It stays hidden until you untick Hidden.");
  }
  function deleteItem(f, it) {
    if (!confirm("Delete \"" + it.title + "\" in every language?\n(Its photos stay in the media folder. Undo all brings it back until you save.)")) return;
    f.items.splice(f.items.indexOf(it), 1);
    LANGS.forEach(function (l) { if (S.ov[l].items) delete S.ov[l].items[it.id]; });
    changed(); select({ kind: "folder", id: f.id });
  }
  function deleteFolder(f) {
    var n = (f.items || []).length;
    if (!confirm("Delete the folder \"" + f.title + "\"" + (n ? " and its " + n + " items" : "") + " in every language?\n(Undo all brings it back until you save.)")) return;
    folders().splice(folders().indexOf(f), 1);
    LANGS.forEach(function (l) {
      if (S.ov[l].folders) delete S.ov[l].folders[f.id];
      (f.items || []).forEach(function (it) { if (S.ov[l].items) delete S.ov[l].items[it.id]; });
    });
    changed(); select({ kind: "welcome" });
  }
  function relinkAll(from, to) {
    var fix = function (u) { return u === from ? to : u && u.indexOf(from + "/") === 0 ? to + u.slice(from.length) : u; };
    ((S.base.home.journey || {}).steps || []).forEach(function (st) { if (st.link) st.link = fix(st.link); });
    folders().forEach(function (f) { (f.items || []).forEach(function (it) {
      (it.links || []).forEach(function (l) {
        if (l.url === from) l.url = to;
        else if (l.url && l.url.indexOf(from + "/") === 0) l.url = to + l.url.slice(from.length);
      });
    }); });
  }

  /* ---------------- generic fields ---------------- */
  function fieldWrap(lbl, control, en, extra) {
    return el("div", { class: "field" }, [
      lbl ? el("label", { text: lbl }) : null,
      control,
      en != null && en !== "" ? el("div", { class: "en" }, [el("b", { text: "EN" }), String(en)]) : null,
      extra || null
    ]);
  }
  function textBox(o) {
    var long = o.long || (o.en && String(o.en).length > 70);
    var inp = el(long ? "textarea" : "input", { dir: "auto", type: long ? null : "text" });
    inp.value = o.value == null ? "" : String(o.value);
    if (isTr() && o.en != null) inp.placeholder = String(o.en);
    if (o.placeholder) inp.placeholder = o.placeholder;
    if (long) inp.rows = Math.min(14, Math.max(3, Math.ceil(Math.max(inp.value.length, String(o.en || "").length) / 85) + 1));
    inp.addEventListener("input", function () { o.set(inp.value); changed(); });
    return inp;
  }
  function tfield(lbl, o) { return fieldWrap(lbl, textBox(o), isTr() ? o.en : null, o.help ? el("div", { class: "en", text: o.help }) : null); }
  function checkField(lbl, val, set) {
    var c = el("input", { type: "checkbox" }); c.checked = !!val;
    c.addEventListener("change", function () { set(c.checked); changed(); });
    return el("div", { class: "field check" }, [el("label", null, [c, lbl])]);
  }
  function selectField(lbl, val, options, set) {
    var s = el("select");
    options.forEach(function (o) { var op = el("option", { value: o, text: o }); if (o === val) op.selected = true; s.appendChild(op); });
    s.addEventListener("change", function () { set(s.value); changed(); });
    return fieldWrap(lbl, s);
  }
  function rowTools(arr, i, mirrors, after) {
    function go(op) { return function () { arrOp(arr, mirrors, op, i); changed(); (after || renderEditor)(); }; }
    return el("span", { class: "row-tools" }, [
      el("button", { class: "icon", title: "Move up", text: "↑", onclick: go("up"), disabled: i === 0 }),
      el("button", { class: "icon", title: "Move down", text: "↓", onclick: go("down"), disabled: i === arr.length - 1 }),
      el("button", { class: "icon danger", title: "Delete", text: "✕", onclick: go("del") })
    ]);
  }
  /* The same move/delete/add is applied to the French and Arabic copies, so they stay in line. */
  function arrOp(arr, mirrors, op, i, newEl) {
    function apply(a, fill) {
      if (op === "up") move(a, i, -1);
      else if (op === "down") move(a, i, 1);
      else if (op === "del") a.splice(i, 1);
      else if (op === "add") a.push(fill(newEl));
    }
    apply(arr, function (x) { return x; });
    (mirrors || []).forEach(function (m) { apply(m.arr, m.fill); });
  }
  function mirrorsAt(path) {
    return LANGS.map(function (l) { var a = getIn(S.ov[l], path); return Array.isArray(a) ? { arr: a, fill: clone } : null; }).filter(Boolean);
  }
  function blankLike(o) {
    if (Array.isArray(o)) return [];
    if (o && typeof o === "object") {
      var r = {};
      Object.keys(o).forEach(function (k) { r[k] = k === "icon" ? o[k] : blankLike(o[k]); });
      return r;
    }
    return typeof o === "boolean" ? false : "";
  }
  function addButtons(list) {
    return el("div", { class: "add-row" }, list.map(function (b) { return el("button", { class: "small", text: b[0], onclick: b[1], disabled: b[2] }); }));
  }
  function keepScroll(fn) { var e = $("editor"), y = e.scrollTop; fn(); e.scrollTop = y; }
  function rerender() { keepScroll(renderEditor); }

  /* Translation of a value inside the home/person/ui tree. Arrays in fr/ar replace the English
     array whole, so the first edit copies the English array and the edit goes into the copy. */
  function trSet(path, v) {
    var o = ov();
    for (var j = 1; j < path.length; j++) {
      var bp = path.slice(0, j);
      var ba = getIn(S.base, bp);
      if (Array.isArray(ba)) {
        var oa = getIn(o, bp);
        if (!Array.isArray(oa)) { oa = clone(ba); setIn(o, bp, oa); }
        alignArr(oa, ba, clone);
        setIn(o, path, v === "" ? clone(getIn(S.base, path)) : v);
        return;
      }
    }
    if (v === "") delIn(o, path); else setIn(o, path, v);
  }
  function pathText(lbl, path, long) {
    var en = getIn(S.base, path);
    return tfield(lbl, {
      en: en, long: long,
      value: isTr() ? getIn(ov(), path) : en,
      set: isTr() ? function (v) { trSet(path, v); } : function (v) { setIn(S.base, path, v); }
    });
  }
  function uploadDirFor(path) {
    if (path[0] === "person") return path[path.length - 1] === "cv" ? "cv" : "media/profile";
    if (path[1] === "journey") return "media/journey";
    return "media/misc";
  }

  function renderNode(parent, path, k, top, sample) {
    var bv = getIn(S.base, path), tr = isTr();
    if (tr && isStruct(path, k)) return;
    if (bv === undefined) {
      if (tr || sample === undefined) return;
      if (isPath(path, k)) { parent.appendChild(pathField(label(k) + " (optional)", "", function (v) { if (v) setIn(S.base, path, v); else delIn(S.base, path); }, uploadDirFor(path), "image/*")); return; }
      if (k === "icon") { parent.appendChild(selectField("Icon (used when there is no photo)", "", [""].concat(ICONS), function (v) { if (v) setIn(S.base, path, v); else delIn(S.base, path); })); return; }
      if (typeof sample === "boolean") parent.appendChild(checkField(label(k), false, function (v) { setIn(S.base, path, v); }));
      else if (typeof sample === "string") parent.appendChild(pathText(label(k) + " (optional)", path));
      return;
    }
    if (typeof bv === "string" || typeof bv === "number") {
      if (!tr && isPath(path, k)) {
        parent.appendChild(pathField(label(k), bv, function (v) { setIn(S.base, path, v); }, uploadDirFor(path), k === "cv" ? "application/pdf" : "image/*"));
        return;
      }
      if (!tr && k === "icon") { parent.appendChild(selectField("Icon", bv, ICONS, function (v) { setIn(S.base, path, v); })); return; }
      parent.appendChild(pathText(label(k), path, LONG_KEYS.indexOf(k) >= 0 || String(bv).length > 70));
      return;
    }
    if (typeof bv === "boolean") {
      if (!tr) parent.appendChild(checkField(label(k), bv, function (v) { setIn(S.base, path, v); }));
      return;
    }
    if (Array.isArray(bv)) {
      var g = top ? parent : el("div", { class: "group" }, [el("div", { class: "gtitle", text: label(k) })]);
      if (!top) parent.appendChild(g);
      if (bv.every(function (x) { return typeof x === "string"; })) stringList(g, path); else objList(g, path);
      return;
    }
    if (bv && typeof bv === "object") {
      var g2 = top ? parent : el("div", { class: "group" }, [el("div", { class: "gtitle", text: label(k) })]);
      if (!top) parent.appendChild(g2);
      Object.keys(bv).forEach(function (kk) { renderNode(g2, path.concat(kk), kk); });
    }
  }
  function stringList(g, path) {
    var arr = getIn(S.base, path), tr = isTr();
    if (!arr.length) g.appendChild(el("div", { class: "empty", text: "Empty." }));
    arr.forEach(function (s, i) {
      var p = path.concat(i);
      var box = textBox({
        en: s, long: s.length > 90,
        value: tr ? getIn(ov(), p) : s,
        set: tr ? function (v) { trSet(p, v); } : function (v) { arr[i] = v; }
      });
      g.appendChild(el("div", { class: "list-row" }, [
        el("div", { class: "grow" }, [box, tr ? el("div", { class: "en" }, [el("b", { text: "EN" }), s]) : null]),
        tr ? null : rowTools(arr, i, mirrorsAt(path), rerender)
      ]));
    });
    if (!tr) g.appendChild(addButtons([["+ Add", function () { arrOp(arr, mirrorsAt(path), "add", 0, ""); changed(); rerender(); }]]));
  }
  function objList(g, path) {
    var arr = getIn(S.base, path), tr = isTr();
    var keys = [], samples = {};
    arr.forEach(function (o) { Object.keys(o || {}).forEach(function (k) { if (keys.indexOf(k) < 0) { keys.push(k); samples[k] = o[k]; } }); });
    if (!arr.length) g.appendChild(el("div", { class: "empty", text: "Empty." }));
    arr.forEach(function (o, i) {
      var first = Object.keys(o).map(function (k) { return o[k]; }).filter(function (v) { return typeof v === "string" && v; })[0];
      var card = el("div", { class: "sub-card" }, [el("div", { class: "sub-card-head" }, [
        el("span", { class: "grow", text: "#" + (i + 1) + "  " + short(first, 70) }),
        tr ? null : rowTools(arr, i, mirrorsAt(path), rerender)
      ])]);
      keys.forEach(function (k) { renderNode(card, path.concat(i, k), k, false, samples[k]); });
      g.appendChild(card);
    });
    if (!tr) g.appendChild(addButtons([["+ Add", function () {
      arrOp(arr, mirrorsAt(path), "add", 0, blankLike(arr[arr.length - 1] || {}));
      changed(); rerender();
    }]]));
  }

  /* ---------------- files and uploads ---------------- */
  function refreshFiles() {
    if (!S.server) return Promise.resolve();
    return fetch("/api/files").then(function (r) { return r.json(); }).then(function (j) {
      S.files = j.files || [];
      var dl = $("filelist"); dl.innerHTML = "";
      S.files.forEach(function (f) { dl.appendChild(el("option", { value: f })); });
    }).catch(function () {});
  }
  function pickFiles(accept, multiple, cb) {
    var i = el("input", { type: "file", accept: accept || null, multiple: multiple || null });
    i.addEventListener("change", function () { if (i.files.length) cb(Array.prototype.slice.call(i.files)); });
    i.click();
  }
  function shrink(file) {
    return new Promise(function (resolve) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var max = 1600, w = img.naturalWidth, h = img.naturalHeight;
        URL.revokeObjectURL(url);
        if (Math.max(w, h) <= max && file.size < 600 * 1024) return resolve({ blob: file, ext: null });
        var r = Math.min(1, max / Math.max(w, h));
        var c = document.createElement("canvas");
        c.width = Math.round(w * r); c.height = Math.round(h * r);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        var png = file.type === "image/png";
        c.toBlob(function (b) { resolve({ blob: b || file, ext: b ? (png ? ".png" : ".jpg") : null }); }, png ? "image/png" : "image/jpeg", 0.85);
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve({ blob: file, ext: null }); };
      img.src = url;
    });
  }
  function upload(file, dir) {
    if (!S.server) { toast("Start the editor with start-admin.bat to upload files.", true); return Promise.resolve(null); }
    var name = file.name;
    var ext = ((name.match(/\.[^.]+$/) || [""])[0]).toLowerCase();
    var stem = slug(name.replace(/\.[^.]+$/, "")) || "file";
    var prep = /^image\/(jpeg|png|webp)$/.test(file.type) ? shrink(file) : Promise.resolve({ blob: file, ext: null });
    return prep.then(function (r) {
      if (r.ext) ext = r.ext;
      if (ext === ".jpeg") ext = ".jpg";
      if (r.blob.size > 95 * 1024 * 1024) { toast(name + " is over 95 MB. Compress it first.", true); return null; }
      if (ext === ".heic") { toast("HEIC photos don't show in browsers. Export it as JPG first.", true); return null; }
      toast("Uploading " + name + "…");
      return fetch("/api/upload?path=" + encodeURIComponent(dir.replace(/\/$/, "") + "/" + stem + ext), {
        method: "POST", headers: { "X-Portfolio-Admin": "1" }, body: r.blob
      }).then(function (res) {
        return res.json().then(function (j) {
          if (!res.ok) { toast(j.error || "Upload failed", true); return null; }
          return refreshFiles().then(function () {
            toast("Added " + j.path + (ext === ".mov" ? " (MOV may not play in every browser: MP4 is safer)" : ""));
            return j.path;
          });
        });
      });
    }).catch(function () { toast("Upload failed: is the editor server running?", true); return null; });
  }
  function isImg(v) { return /\.(jpe?g|png|webp|gif|svg)$/i.test(v || ""); }
  function pathField(lbl, val, set, dir, accept) {
    var inp = el("input", { type: "text", list: "filelist", dir: "ltr", placeholder: dir + "/…" });
    inp.value = val || "";
    var th = el("img", { class: "thumb", alt: "" });
    th.onerror = function () { th.style.visibility = "hidden"; };
    var miss = el("div", { class: "missing" });
    function upd() {
      var v = inp.value.trim();
      th.style.visibility = isImg(v) ? "visible" : "hidden";
      if (isImg(v)) th.src = "../" + v;
      miss.textContent = isLocalPath(v) && S.files.length && S.files.indexOf(v) < 0 ? "⚠ This file is not in the site folder." : "";
    }
    inp.addEventListener("input", function () { set(inp.value.trim()); upd(); changed(); });
    var up = el("button", { class: "small", text: "Upload…", disabled: !S.server, onclick: function () {
      pickFiles(accept, false, function (fs) {
        upload(fs[0], dir).then(function (p) { if (p) { inp.value = p; set(p); upd(); changed(); } });
      });
    } });
    upd();
    return fieldWrap(lbl, el("div", { class: "path-row" }, [th, inp, up]), null, miss);
  }

  /* ---------------- pages ---------------- */
  function head(ed, title, sub, actions) {
    ed.appendChild(el("div", { class: "ed-head" }, [
      el("h2", null, [title, sub ? el("div", { class: "sub", text: sub }) : null]),
      el("div", { class: "ed-actions" }, actions || [])
    ]));
  }
  function card(title, help, kids) {
    return el("div", { class: "card" }, [el("h3", null, [title, help ? el("span", { class: "help", text: help }) : null])].concat(kids || []));
  }
  function trNote(ed) {
    if (!isTr()) return;
    ed.appendChild(el("div", { class: "tr-note", text:
      "You are editing the " + LANG_NAME[S.lang] + " version. Grey text is the English. A box left empty shows the English text on the site. " +
      "Photos, links, order, and adding or deleting things are done in the English tab and apply to every language." }));
  }

  function renderEditor() {
    var ed = $("editor");
    ed.innerHTML = "";
    if (!S.base) return;
    var k = S.sel.kind;
    if (k === "welcome") return welcome(ed);
    if (k === "person") { head(ed, "Profile and contact", "Name, photo, links, CV file and the hero text."); trNote(ed); var c = card("Profile"); ed.appendChild(c); renderNode(c, ["person"], "person", true); return; }
    if (k === "ui") { head(ed, "Buttons and labels", "The small words of the interface: menu, buttons, section titles."); trNote(ed); var u = card("Interface"); ed.appendChild(u); renderNode(u, ["ui"], "ui", true); return; }
    if (k === "home") {
      var hs = HOME_SECTIONS.filter(function (h) { return h[0] === S.sel.key; })[0];
      head(ed, hs ? hs[1] : S.sel.key, "Home page section");
      trNote(ed);
      var hc = card(hs ? hs[1] : S.sel.key); ed.appendChild(hc);
      renderNode(hc, ["home", S.sel.key], S.sel.key, true);
      return;
    }
    if (k === "folder") return folderPage(ed);
    if (k === "item") return itemPage(ed);
  }

  function welcome(ed) {
    head(ed, "Edit your portfolio", "Pick something on the left.");
    ed.appendChild(card("How it works", null, [el("div", { class: "welcome" }, [
      el("ul", null, [
        el("li", { text: "English tab: change any text, photo or link; add, hide, reorder or delete folders and items (arrows and dot next to each name on the left)." }),
        el("li", { text: "Français and العربية tabs: translate the same text. An empty box falls back to English, and the list on the left marks untranslated items with EN." }),
        el("li", { text: "The preview on the right shows your changes before you save." }),
        el("li", { text: "Save (or Ctrl+S) writes content/content.js, fr.js and ar.js. The previous version is kept in admin/backups/." }),
        el("li", { text: "Publish sends what you saved to GitHub. The live site updates about a minute later." }),
        el("li", { text: "New folders and items start hidden, so nothing half-finished goes online. Untick Hidden when it's ready." }),
        el("li", { text: "Check lists missing files, broken links and untranslated items." })
      ])
    ])]));
    if (!S.server) ed.appendChild(card("Read-only", null, [el("p", { text: "The editor server isn't running, so you can look but not save. Double-click start-admin.bat in the portfolio folder, then open http://127.0.0.1:8765/admin/." })]));
  }

  function idField(lbl, value, taken, onRename, help) {
    var inp = el("input", { type: "text", dir: "ltr" }); inp.value = value;
    var err = el("div", { class: "err" });
    inp.addEventListener("change", function () {
      var v = slug(inp.value);
      err.textContent = "";
      if (!v) { err.textContent = "Use letters, numbers and -"; inp.value = value; return; }
      if (v === value) { inp.value = v; return; }
      if (taken.indexOf(v) >= 0) { err.textContent = "Already used by another one."; inp.value = value; return; }
      onRename(v);
    });
    return fieldWrap(lbl, inp, null, el("div", null, [el("div", { class: "en", text: help }), err]));
  }

  function folderPage(ed) {
    var fi = folderIndex(S.sel.id), f = folders()[fi];
    if (!f) return welcome(ed);
    var tr = isTr();
    head(ed, f.title || f.id, "Folder · " + (f.items || []).length + " items" + (f.hidden ? " · hidden" : ""), tr ? [] : [
      el("button", { class: "small", text: f.hidden ? "Show on the site" : "Hide from the site", onclick: function () { toggleHidden(f); changed(); renderSide(); rerender(); } }),
      el("button", { class: "small danger", text: "Delete folder", onclick: function () { deleteFolder(f); } })
    ]);
    trNote(ed);
    if (f.hidden) ed.appendChild(el("div", { class: "tr-note", text: "Hidden: visitors don't see this folder." }));
    var c = card("Folder");
    if (tr) {
      var ofo = function (create) { var o = ov(); if (create) { o.folders = o.folders || {}; o.folders[f.id] = o.folders[f.id] || {}; } return (o.folders || {})[f.id]; };
      var cur = ofo() || {};
      ["title", "note"].forEach(function (k) {
        c.appendChild(tfield(k === "title" ? "Title" : "Short line under the title", { en: f[k], value: cur[k], set: function (v) {
          var o = ofo(true); if (v === "") delete o[k]; else o[k] = v;
          if (!Object.keys(o).length) delete ov().folders[f.id];
        } }));
      });
      var tg = el("div", { class: "group" }, [el("div", { class: "gtitle", text: "Tags" })]);
      (f.tags || []).forEach(function (t, i) {
        tg.appendChild(tfield(null, { en: t, value: (cur.tags || [])[i], set: function (v) {
          var o = ofo(true);
          if (!Array.isArray(o.tags)) o.tags = clone(f.tags);
          alignArr(o.tags, f.tags, clone);
          o.tags[i] = v === "" ? f.tags[i] : v;
        } }));
      });
      c.appendChild(tg);
    } else {
      c.appendChild(idField("Id (used in the web address)", f.id, folders().map(function (x) { return x.id; }), function (v) {
        var old = f.id;
        LANGS.forEach(function (l) { var o = S.ov[l].folders; if (o && o[old]) { o[v] = o[old]; delete o[old]; } });
        relinkAll("#/" + old, "#/" + v);
        f.id = v; S.sel.id = v; changed(); renderSide(); syncPreview(); rerender();
      }, "Address: #/" + f.id));
      c.appendChild(tfield("Title", { value: f.title, set: function (v) { f.title = v; } }));
      c.appendChild(tfield("Short line under the title", { value: f.note, set: function (v) { f.note = v; } }));
      c.appendChild(selectField("Icon", f.icon, ICONS, function (v) { f.icon = v; }));
      var TIERS = ["Main: big card in the top row", "Secondary: small row under it", "Least: smallest, at the end of the small row"];
      c.appendChild(selectField("Importance on the home page", TIERS[(f.tier || 1) - 1] || TIERS[0], TIERS, function (v) {
        var t = TIERS.indexOf(v) + 1; if (t > 1) f.tier = t; else delete f.tier;
      }));
      c.appendChild(pathField("Card image on the home page (optional: otherwise the first item's cover)", f.cover, function (v) { if (v) f.cover = v; else delete f.cover; }, "media/" + f.id, "image/*"));
      f.tags = f.tags || [];
      var g = el("div", { class: "group" }, [el("div", { class: "gtitle", text: "Tags (the first two show on the folder)" })]);
      c.appendChild(g);
      var tagMirrors = function () {
        return LANGS.map(function (l) { var o = (S.ov[l].folders || {})[f.id]; return o && Array.isArray(o.tags) ? { arr: o.tags, fill: clone } : null; }).filter(Boolean);
      };
      f.tags.forEach(function (t, i) {
        g.appendChild(el("div", { class: "list-row" }, [
          el("div", { class: "grow" }, [textBox({ value: t, set: function (v) { f.tags[i] = v; } })]),
          rowTools(f.tags, i, tagMirrors(), rerender)
        ]));
      });
      g.appendChild(addButtons([["+ Add tag", function () { arrOp(f.tags, tagMirrors(), "add", 0, ""); changed(); rerender(); }]]));
    }
    ed.appendChild(c);

    var list = card("Items in this folder", tr ? null : "Click one to edit it");
    (f.items || []).forEach(function (it, ii) {
      list.appendChild(el("div", { class: "list-row" }, [
        el("div", { class: "grow" }, [el("button", { class: "ghost", style: "width:100%;text-align:start", onclick: function () { select({ kind: "item", fid: f.id, id: it.id }); } }, [
          (it.title || it.id) + (it.hidden ? "  (hidden)" : "")
        ])]),
        tr ? null : rowTools(f.items, ii, [], function () { renderSide(); rerender(); })
      ]));
    });
    if (!tr) list.appendChild(addButtons([["+ New item", function () { addItem(fi); }]]));
    ed.appendChild(list);
  }

  function itemPage(ed) {
    var fi = folderIndex(S.sel.fid), f = folders()[fi];
    var it = f && (f.items || []).filter(function (x) { return x.id === S.sel.id; })[0];
    if (!it) return welcome(ed);
    var tr = isTr(), id = it.id;
    var mediaDir = "media/" + id;

    var moveSel = el("select", { title: "Move to another folder" });
    folders().forEach(function (x) { var o = el("option", { value: x.id, text: "Folder: " + x.title }); if (x === f) o.selected = true; moveSel.appendChild(o); });
    moveSel.addEventListener("change", function () {
      var to = folders()[folderIndex(moveSel.value)];
      f.items.splice(f.items.indexOf(it), 1); to.items.push(it);
      relinkAll("#/" + f.id + "/" + id, "#/" + to.id + "/" + id);
      changed(); select({ kind: "item", fid: to.id, id: id });
    });
    head(ed, it.title || id, f.title + " · " + id + (it.hidden ? " · hidden" : ""), tr ? [] : [
      el("button", { class: "small", text: it.hidden ? "Show on the site" : "Hide from the site", onclick: function () { toggleHidden(it); changed(); renderSide(); rerender(); } }),
      moveSel,
      el("button", { class: "small danger", text: "Delete", onclick: function () { deleteItem(f, it); } })
    ]);
    trNote(ed);
    if (it.hidden) ed.appendChild(el("div", { class: "tr-note", text: "Hidden: visitors don't see this item, and the preview can't open it either. Click “Show on the site” when it's ready." }));

    // text fields of the item (title, summary...)
    function itemText(lbl, k, long, help) {
      if (!tr) return tfield(lbl, { value: it[k], long: long, help: help, set: function (v) { it[k] = v; } });
      var o = ovItem(id) || {};
      return tfield(lbl, { en: it[k], value: o[k], long: long, set: function (v) {
        var t = ovItem(id, true); if (v === "") delete t[k]; else t[k] = v; pruneOvItem(id);
      } });
    }
    // fr/ar arrays: captions/links/proofs are lists of labels; facts/body replace the English list whole
    function trArr(k, i, sub, v) {
      var t = ovItem(id, true);
      var strMode = k === "captions" || k === "links" || k === "proofs";
      var ba = it[k === "captions" ? "media" : k] || [];
      if (!Array.isArray(t[k])) t[k] = strMode ? ba.map(function () { return ""; }) : clone(ba);
      alignArr(t[k], ba, strMode ? function () { return ""; } : clone);
      if (strMode) { t[k][i] = v; if (t[k].every(function (x) { return !x; })) delete t[k]; }
      else if (k === "facts") t[k][i][sub] = v === "" ? ba[i][sub] : v;
      else t[k][i] = v === "" ? ba[i] : v;
      pruneOvItem(id);
    }
    function mirrors(k) {
      var map = { media: "captions", links: "links", proofs: "proofs", facts: "facts", body: "body" };
      var fill = k === "facts" || k === "body" ? clone : function () { return ""; };
      return LANGS.map(function (l) {
        var o = (S.ov[l].items || {})[id];
        return o && Array.isArray(o[map[k]]) ? { arr: o[map[k]], fill: fill } : null;
      }).filter(Boolean);
    }
    function arr(k) { if (!Array.isArray(it[k])) it[k] = []; return it[k]; }
    var ovi = function () { return ovItem(id) || {}; };

    /* basics */
    var b = card("Basics");
    if (!tr) b.appendChild(idField("Id (used in the web address)", id, allItemIds(), function (v) {
      LANGS.forEach(function (l) { var o = S.ov[l].items; if (o && o[id]) { o[v] = o[id]; delete o[id]; } });
      relinkAll("#/" + f.id + "/" + id, "#/" + f.id + "/" + v);
      it.id = v; S.sel.id = v; changed(); renderSide(); syncPreview(); rerender();
    }, "Address: #/" + f.id + "/" + id));
    b.appendChild(itemText("Title", "title"));
    b.appendChild(el("div", { class: "grid2" }, [
      itemText("Type (small line above the title)", "kind"),
      itemText("Date", "date"),
      itemText("Context (where, with whom)", "context"),
      itemText("Badge (optional, e.g. “1st place”)", "badge")
    ]));
    if (!tr) b.appendChild(pathField("Cover image (shown on the card)", it.cover, function (v) { it.cover = v; }, mediaDir, "image/*"));
    ed.appendChild(b);

    /* text */
    var t = card("Text");
    t.appendChild(itemText("Summary (one or two sentences, shown on the card)", "summary", true));
    t.appendChild(itemText("My part (what you did yourself)", "role", true, "In team work, say what was yours. Never claim the team's work."));
    ed.appendChild(t);

    /* facts */
    var fc = card("Key facts", "Label and value, shown as a list");
    var facts = arr("facts");
    if (!facts.length) fc.appendChild(el("div", { class: "empty", text: "No facts." }));
    facts.forEach(function (pair, i) {
      var o = (ovi().facts || [])[i] || [];
      var l = textBox({ en: pair[0], value: tr ? o[0] : pair[0], placeholder: tr ? null : "Label", set: tr ? function (v) { trArr("facts", i, 0, v); } : function (v) { pair[0] = v; } });
      var v = textBox({ en: pair[1], value: tr ? o[1] : pair[1], placeholder: tr ? null : "Value", set: tr ? function (x) { trArr("facts", i, 1, x); } : function (x) { pair[1] = x; } });
      fc.appendChild(el("div", { class: "list-row" }, [el("div", { class: "grow" }, [el("div", { class: "pair" }, [l, v])]), tr ? null : rowTools(facts, i, mirrors("facts"), rerender)]));
    });
    if (!tr) fc.appendChild(addButtons([["+ Add fact", function () { arrOp(facts, mirrors("facts"), "add", 0, ["", ""]); changed(); rerender(); }]]));
    ed.appendChild(fc);

    /* paragraphs */
    var bc = card("Paragraphs", "The full description on the item page");
    var body = arr("body");
    if (!body.length) bc.appendChild(el("div", { class: "empty", text: "No paragraphs." }));
    body.forEach(function (p, i) {
      var box = textBox({ en: p, long: true, value: tr ? (ovi().body || [])[i] : p, set: tr ? function (v) { trArr("body", i, null, v); } : function (v) { body[i] = v; } });
      bc.appendChild(el("div", { class: "list-row" }, [el("div", { class: "grow" }, [box, tr ? el("div", { class: "en" }, [el("b", { text: "EN" }), p]) : null]), tr ? null : rowTools(body, i, mirrors("body"), rerender)]));
    });
    if (!tr) bc.appendChild(addButtons([["+ Add paragraph", function () { arrOp(body, mirrors("body"), "add", 0, ""); changed(); rerender(); }]]));
    ed.appendChild(bc);

    /* media */
    var mc = card("Photos and videos", tr ? "Translate the captions" : "Images are resized to 1600 px when uploaded");
    var media = arr("media");
    if (!media.length) mc.appendChild(el("div", { class: "empty", text: "No photos or videos." }));
    media.forEach(function (m, i) {
      var thumbSrc = m.type === "video" ? m.poster : m.src;
      var th = isImg(thumbSrc) ? el("img", { class: "big-thumb", src: "../" + thumbSrc, alt: "" }) : el("div", { class: "big-thumb" });
      var fields = el("div");
      if (tr) {
        fields.appendChild(tfield("Caption", { en: m.caption, value: (ovi().captions || [])[i], set: function (v) { trArr("captions", i, null, v); } }));
      } else {
        fields.appendChild(selectField("Type", m.type || "image", ["image", "video"], function (v) { m.type = v; if (v !== "video") delete m.poster; rerender(); }));
        fields.appendChild(pathField(m.type === "video" ? "Video file (MP4)" : "Image file", m.src, function (v) { m.src = v; }, mediaDir, m.type === "video" ? "video/mp4,video/webm,video/*" : "image/*"));
        if (m.type === "video") fields.appendChild(pathField("Poster image (shown before play)", m.poster, function (v) { if (v) m.poster = v; else delete m.poster; }, mediaDir, "image/*"));
        if (m.type === "video") fields.appendChild(checkField("Vertical (phone) video: show it small, side by side with other vertical videos", m.vertical, function (v) { if (v) m.vertical = true; else delete m.vertical; }));
        fields.appendChild(tfield("Caption", { value: m.caption, set: function (v) { m.caption = v; } }));
      }
      mc.appendChild(el("div", { class: "sub-card" }, [
        el("div", { class: "sub-card-head" }, [el("span", { class: "grow", text: "#" + (i + 1) + "  " + (m.type || "image") }), tr ? null : rowTools(media, i, mirrors("media"), rerender)]),
        el("div", { class: "media-card" }, [th, fields])
      ]));
    });
    if (!tr) mc.appendChild(addButtons([
      ["Upload photos or videos…", function () {
        pickFiles("image/*,video/*", true, function (fs) {
          fs.reduce(function (p, file) {
            return p.then(function () {
              return upload(file, mediaDir).then(function (path) {
                if (!path) return;
                arrOp(media, mirrors("media"), "add", 0, { type: /^video\//.test(file.type) ? "video" : "image", src: path, caption: "" });
              });
            });
          }, Promise.resolve()).then(function () { changed(); rerender(); });
        });
      }, !S.server],
      ["+ Add by path", function () { arrOp(media, mirrors("media"), "add", 0, { type: "image", src: "", caption: "" }); changed(); rerender(); }]
    ]));
    ed.appendChild(mc);

    /* links */
    var lc = card("Links", tr ? "Translate the button text" : "Buttons on the item page. Use #/folder/item to link to another item");
    var links = arr("links");
    if (!links.length) lc.appendChild(el("div", { class: "empty", text: "No links." }));
    links.forEach(function (x, i) {
      var c = el("div", { class: "sub-card" }, [el("div", { class: "sub-card-head" }, [el("span", { class: "grow", text: "#" + (i + 1) + "  " + short(x.url, 60) }), tr ? null : rowTools(links, i, mirrors("links"), rerender)])]);
      if (tr) c.appendChild(tfield("Button text", { en: x.label, value: (ovi().links || [])[i], set: function (v) { trArr("links", i, null, v); } }));
      else {
        c.appendChild(el("div", { class: "grid2" }, [
          tfield("Button text", { value: x.label, set: function (v) { x.label = v; } }),
          tfield("Address", { value: x.url, placeholder: "https://…", set: function (v) { x.url = v; } })
        ]));
      }
      lc.appendChild(c);
    });
    if (!tr) lc.appendChild(addButtons([["+ Add link", function () { arrOp(links, mirrors("links"), "add", 0, { label: "", url: "" }); changed(); rerender(); }]]));
    ed.appendChild(lc);

    /* proofs */
    var pc = card("Proof (certificates, documents)", tr ? "Translate the labels" : "Check a PDF for other people's personal data before adding it");
    var proofs = arr("proofs");
    if (!proofs.length) pc.appendChild(el("div", { class: "empty", text: "No proof documents." }));
    proofs.forEach(function (x, i) {
      var c = el("div", { class: "sub-card" }, [el("div", { class: "sub-card-head" }, [el("span", { class: "grow", text: "#" + (i + 1) + "  " + short(x.label, 60) }), tr ? null : rowTools(proofs, i, mirrors("proofs"), rerender)])]);
      if (tr) c.appendChild(tfield("Label", { en: x.label, value: (ovi().proofs || [])[i], set: function (v) { trArr("proofs", i, null, v); } }));
      else {
        c.appendChild(tfield("Label", { value: x.label, set: function (v) { x.label = v; } }));
        c.appendChild(pathField("PDF file", x.file, function (v) { if (v) x.file = v; else delete x.file; }, "docs/certificates", "application/pdf"));
        c.appendChild(pathField("Preview image", x.image, function (v) { if (v) x.image = v; else delete x.image; }, "media/certificates", "image/*"));
      }
      pc.appendChild(c);
    });
    if (!tr) pc.appendChild(addButtons([["+ Add proof", function () { arrOp(proofs, mirrors("proofs"), "add", 0, { label: "", file: "", image: "" }); changed(); rerender(); }]]));
    ed.appendChild(pc);
  }

  /* ---------------- check, save, publish ---------------- */
  function validate() {
    var errors = [], warns = [], fids = {}, iids = {};
    folders().forEach(function (f) {
      if (!/^[a-z0-9-]+$/.test(f.id || "")) errors.push("Folder “" + f.title + "”: the id may only use a-z, 0-9 and -.");
      if (fids[f.id]) errors.push("Two folders use the id “" + f.id + "”.");
      fids[f.id] = 1;
      if (!f.title) warns.push("Folder “" + f.id + "” has no title.");
      (f.items || []).forEach(function (it) {
        if (!/^[a-z0-9-]+$/.test(it.id || "")) errors.push("Item “" + it.title + "”: the id may only use a-z, 0-9 and -.");
        if (iids[it.id]) errors.push("Two items use the id “" + it.id + "”.");
        iids[it.id] = f.id;
        if (!it.title) warns.push("An item in “" + f.title + "” has no title.");
      });
    });
    (function walk(o, where, root) {
      if (Array.isArray(o)) return o.forEach(function (x) { walk(x, where, root); });
      if (!o || typeof o !== "object") return;
      var here = o.title ? o.title : where;
      Object.keys(o).forEach(function (k) {
        var v = o[k];
        if (typeof v === "string" && (isPath([root], k) || k === "url") && isLocalPath(v) && S.files.length && S.files.indexOf(v) < 0 && !/\.html?$/.test(v))
          warns.push("Missing file: " + v + " (" + here + ")");
        if ((k === "url" || k === "link") && /^#\//.test(v)) {
          var m = v.slice(2).split("/");
          if (SECTIONS.indexOf(m[0]) < 0 && (!fids[m[0]] || (m[1] && iids[m[1]] !== m[0]))) warns.push("Link to " + v + " in “" + here + "” goes nowhere.");
        }
        if (v && typeof v === "object") walk(v, here, root || k);
      });
    })(S.base, "profile", "");
    folders().forEach(function (f) {
      if ((f.items || []).length === 0 && !f.hidden) warns.push("Folder “" + f.title + "” is empty.");
    });
    LANGS.forEach(function (l) {
      var miss = [];
      folders().forEach(function (f) { if (f.hidden) return; (f.items || []).forEach(function (it) { if (!it.hidden && !(S.ov[l].items || {})[it.id]) miss.push(it.title); }); });
      if (miss.length) warns.push(LANG_NAME[l] + ", not translated yet: " + miss.join(", ") + ".");
    });
    if (!S.server) warns.push("The editor server isn't running, so missing files can't be checked.");
    return { errors: errors, warns: warns };
  }
  function modal(kids) { var b = $("modalBox"); b.innerHTML = ""; kids.forEach(function (k) { if (k) b.appendChild(k); }); $("modal").hidden = false; }
  function closeModal() { $("modal").hidden = true; }
  function showCheck(v) {
    var ul = el("ul");
    v.errors.forEach(function (e) { ul.appendChild(el("li", { class: "e", text: e })); });
    v.warns.forEach(function (w) { ul.appendChild(el("li", { class: "w", text: w })); });
    modal([
      el("h3", { text: v.errors.length ? "Fix these before saving" : v.warns.length ? "A few things to look at" : "All good" }),
      v.errors.length || v.warns.length ? ul : el("p", { text: "No missing files, broken links or untranslated items." }),
      el("div", { class: "btns" }, [el("button", { class: "primary", text: "OK", onclick: closeModal })])
    ]);
  }
  function post(url, data) {
    return fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "X-Portfolio-Admin": "1" }, body: JSON.stringify(data) })
      .then(function (res) { return res.json().then(function (j) { if (!res.ok) { toast(j.error || "Failed", true); return null; } return j; }); })
      .catch(function () { toast("Can't reach the editor server. Is start-admin.bat running?", true); return null; });
  }
  function save() {
    if (!S.server) { toast("Read-only: start the editor with start-admin.bat to save.", true); return Promise.resolve(false); }
    var v = validate();
    if (v.errors.length) { showCheck(v); return Promise.resolve(false); }
    tidy();
    var t = fileTexts(), files = {};
    FILES.forEach(function (n) { if (t[n] !== S.saved[n]) files[n] = t[n]; });
    if (!Object.keys(files).length) { toast("Nothing to save."); return Promise.resolve(true); }
    return post("/api/save", { files: files }).then(function (r) {
      if (!r) return false;
      S.saved = t; updateDirty(); toast("Saved " + r.saved.join(", ") + ".");
      return true;
    });
  }
  function publish() {
    if (!S.server) return toast("Read-only: start the editor with start-admin.bat first.", true);
    if (isDirty()) return toast("Save your changes first.", true);
    fetch("/api/status").then(function (r) { return r.json(); }).then(function (st) {
      if (!st.git) return modal([el("h3", { text: "Not a git folder" }), el("pre", { text: st.output || "" }), el("div", { class: "btns" }, [el("button", { text: "Close", onclick: closeModal })])]);
      var msg = el("input", { type: "text", value: "Update portfolio content", style: "width:100%;padding:7px 10px;border:1px solid #e3e5ee;border-radius:8px" });
      var go = el("button", { class: "primary", text: "Publish now", disabled: !st.changes });
      modal([
        el("h3", { text: "Publish to GitHub" }),
        el("p", { text: "This sends the saved changes below to " + st.remote + " (branch " + st.branch + "). The live site updates about a minute later." }),
        el("pre", { text: st.changes || "Nothing to publish: everything is already online." }),
        fieldWrap("Short description of the change", msg),
        el("div", { class: "btns" }, [el("button", { text: "Cancel", onclick: closeModal }), go])
      ]);
      go.addEventListener("click", function () {
        go.disabled = true; go.textContent = "Publishing…";
        post("/api/publish", { message: msg.value }).then(function (r) {
          if (!r) { go.disabled = false; go.textContent = "Publish now"; return; }
          modal([
            el("h3", { text: r.ok ? "Published" : "Publishing failed" }),
            el("p", { text: r.ok ? "GitHub has the new version. The site updates in about a minute." : "Nothing went online. The log says why:" }),
            el("pre", { text: r.log }),
            el("div", { class: "btns" }, [el("button", { class: "primary", text: "Close", onclick: closeModal })])
          ]);
        });
      });
    }).catch(function () { toast("Can't reach the editor server.", true); });
  }

  /* ---------------- start ---------------- */
  function setLang(l) {
    S.lang = l;
    Array.prototype.forEach.call(document.querySelectorAll(".langs button"), function (b) { b.classList.toggle("on", b.dataset.lang === l); });
    renderSide(); renderEditor(); syncPreview();
  }
  function wire() {
    Array.prototype.forEach.call(document.querySelectorAll(".langs button"), function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
    $("btnSave").addEventListener("click", save);
    $("btnCheck").addEventListener("click", function () { refreshFiles().then(function () { showCheck(validate()); }); });
    $("btnPublish").addEventListener("click", publish);
    $("btnRevert").addEventListener("click", function () {
      if (isDirty() && !confirm("Throw away every change since the last save?")) return;
      loadAll().then(function () { updateDirty(); renderSide(); renderEditor(); try { $("preview").contentWindow.location.reload(); } catch (e) {} toast("Back to the last saved version."); });
    });
    $("btnPreview").addEventListener("click", function () {
      var lay = document.querySelector(".layout");
      if (window.innerWidth <= 1100) lay.classList.toggle("show-preview"); else lay.classList.toggle("no-preview");
    });
    $("btnOpenSite").addEventListener("click", function () { window.open(siteUrl(), "_blank"); });
    $("modal").addEventListener("click", function (e) { if (e.target === $("modal")) closeModal(); });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); save(); }
      if (e.key === "Escape" && !$("modal").hidden) closeModal();
    });
    window.addEventListener("beforeunload", function (e) { if (S.base && isDirty()) { e.preventDefault(); e.returnValue = ""; } });
  }

  wire();
  fetch("/api/ping", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    .then(function (j) {
      S.server = !!(j && j.ok);
      if (!S.server) {
        var b = $("banner");
        b.hidden = false;
        b.textContent = "Read-only: the editor server isn't running. Double-click start-admin.bat in the portfolio folder, then open http://127.0.0.1:8765/admin/";
        $("btnSave").disabled = true; $("btnPublish").disabled = true;
      }
      return refreshFiles();
    })
    .then(loadAll)
    .then(function () { renderSide(); renderEditor(); syncPreview(); })
    .catch(function (e) { $("editor").textContent = "Could not load the content: " + e.message; });
})();
