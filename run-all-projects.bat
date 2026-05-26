@echo off
REM Kill all node processes
taskkill /F /IM node.exe >nul 2>&1
timeout /t 3 /nobreak

REM Change to project directory
cd /d D:\micro-frontend-test\hello-mfe\mfe-demo

REM Start all projects
echo Starting all Angular projects...
call npm run run:all
