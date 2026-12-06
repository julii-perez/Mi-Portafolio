@echo off
title Detener Portafolio Juliana
set FOUND=

for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":4300" ^| findstr "LISTENING"') do (
  taskkill /PID %%a /T /F >nul 2>&1
  set FOUND=1
)

if defined FOUND (
  echo Servidor del portafolio detenido.
) else (
  echo No habia ningun servidor escuchando en el puerto 4300.
)
pause
