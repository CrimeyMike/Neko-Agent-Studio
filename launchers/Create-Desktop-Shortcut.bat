@echo off
chcp 65001 >nul
title Create Desktop Shortcut - Neko Agent Studio
cd /d "%~dp0"

set "TARGET="
if exist "%~dp0Neko-Agent-Studio.exe" (
  set "TARGET=%~dp0Neko-Agent-Studio.exe"
) else if exist "%~dp0Start-Neko-Agent-Studio.bat" (
  set "TARGET=%~dp0Start-Neko-Agent-Studio.bat"
)

if "%TARGET%"=="" (
  echo.
  echo  [!] Could not find Neko-Agent-Studio.exe or Start-Neko-Agent-Studio.bat in this folder.
  echo.
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ws = New-Object -ComObject WScript.Shell; " ^
  "$desktop = [Environment]::GetFolderPath('Desktop'); " ^
  "$lnk = $ws.CreateShortcut((Join-Path $desktop 'Neko Agent Studio.lnk')); " ^
  "$lnk.TargetPath = '%TARGET%'; " ^
  "$lnk.WorkingDirectory = '%~dp0'; " ^
  "$lnk.Description = 'Neko Agent Studio - One-Click Catgirl AI Agent Console'; " ^
  "$lnk.Save(); " ^
  "Write-Host '  [OK] Desktop shortcut created: Neko Agent Studio.lnk' -ForegroundColor Green"

echo.
echo  You can now double-click "Neko Agent Studio" directly from your Desktop!
echo.
pause
