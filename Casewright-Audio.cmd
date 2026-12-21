@echo off
setlocal
cd /d "%~dp0" || exit /b 1
chcp 65001 >nul
title Casewright - Tonstudio
where.exe node.exe >nul 2>&1 || goto missing
node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)"
if errorlevel 1 goto missing
if /I "%~1"=="--plan" goto plan
node.exe scripts\audio.js --studio
goto end
:plan
node.exe scripts\audio.js
exit /b %errorlevel%
:missing
echo Bitte Node.js 22 oder neuer installieren und das Tonstudio neu starten.
echo https://nodejs.org/
:end
pause
endlocal
