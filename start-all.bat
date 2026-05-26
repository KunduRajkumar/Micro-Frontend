@echo off
REM Kill any existing node processes
taskkill /F /IM node.exe 2>nul
timeout /t 3

REM Set the project root
cd /d D:\micro-frontend-test\hello-mfe\mfe-demo

REM Start Shell on 4200
START "Shell (4200)" cmd /k "ng serve shell --port 4200"
timeout /t 5

REM Start Product on 4201
START "Product (4201)" cmd /k "ng serve product --port 4201"
timeout /t 5

REM Start Account on 4202
START "Account (4202)" cmd /k "ng serve account --port 4202"
timeout /t 5

REM Start Billing on 4203
START "Billing (4203)" cmd /k "nx serve projects/billing --port 4203"

echo All projects started!
echo Shell: http://localhost:4200
echo Product: http://localhost:4201
echo Account: http://localhost:4202
echo Billing: http://localhost:4203
