@echo off
title Portafolio Juliana
cd /d "%~dp0"

netstat -ano | findstr ":4300" | findstr "LISTENING" >nul
if %errorlevel%==0 (
  echo El servidor ya esta en ejecucion.
  echo Abriendo http://localhost:4300 ...
  start "" http://localhost:4300
  timeout /t 3 >nul
  exit /b
)

echo Iniciando el portafolio en http://localhost:4300 ...
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 6; Start-Process 'http://localhost:4300'"
call npm start
