@echo off
title TrackIT Server

cd /d "%~dp0"

echo Starting TrackIT...

if not exist node_modules (
    call npm install
)

start "" http://localhost:5000

call npm run dev

pause