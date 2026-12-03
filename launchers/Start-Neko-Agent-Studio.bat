@echo off
chcp 65001 >nul
title Neko Agent Studio
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  [!] Node.js (v18+) is required for the Portable package.
  echo  [!] Tip: Download Neko-Agent-Studio-win-x64.zip for the standalone .exe (no Node.js needed!),
  echo      or install Node.js from https://nodejs.org/
  echo.
  pause
  exit /b 1
)

echo.
echo  Starting Neko Agent Studio...
echo  Your browser will open automatically. Close this window to stop the studio.
echo.
node "%~dp0bin\neko-agent.js" ui
if errorlevel 1 (
  echo.
  echo  [!] Neko Agent Studio exited with an error.
  pause
)
