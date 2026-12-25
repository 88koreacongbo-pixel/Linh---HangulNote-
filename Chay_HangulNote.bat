@echo off
title HangulNote Local Server
echo Dang khoi dong HangulNote tai http://localhost:8765 ...
start "" http://localhost:8765
powershell -ExecutionPolicy Bypass -File "%~dp0start_server.ps1" -Port 8765
pause
