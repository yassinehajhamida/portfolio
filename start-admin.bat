@echo off
rem Opens the portfolio editor at http://127.0.0.1:8765/admin/
rem Close this window to stop the editor.
cd /d "%~dp0"
where py >nul 2>nul && (py -3 admin\server.py & goto :eof)
python admin\server.py
pause
