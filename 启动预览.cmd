@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "preview=http://127.0.0.1:4000/"
curl.exe --noproxy "*" -fs --max-time 3 "%preview%" | findstr.exe /L /C:"/css/blog_basic.css" /C:"/pine.js" >nul
if not errorlevel 1 (
    start "" "%preview%"
    exit /b 0
)
call ".\node_modules\.bin\hexo.cmd" server --open
if errorlevel 1 pause
