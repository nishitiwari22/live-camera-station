@echo off
title Live AI Camera Station
cd /d "%~dp0"
echo Starting Live AI Camera Station...
where py >nul 2>nul
if %errorlevel%==0 (
  start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:8000"
  py -m http.server 8000
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:8000"
    python -m http.server 8000
  ) else (
    echo Python was not found. Install Python 3 from https://www.python.org/downloads/
    echo During installation, tick "Add Python to PATH".
    pause
  )
)
