# Run all micro-frontend projects in separate PowerShell windows

$projectPath = "D:\micro-frontend-test\hello-mfe\mfe-demo"

Write-Host "Starting all micro-frontend projects..." -ForegroundColor Green
Write-Host ""

# Start Shell (Angular) - Port 4200
Write-Host "Starting Shell (Angular) on port 4200..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectPath'; ng serve shell --port 4200`""

# Start Product (Angular) - Port 4201
Start-Sleep -Seconds 3
Write-Host "Starting Product (Angular) on port 4201..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectPath'; ng serve product --port 4201`""

# Start Account (Angular) - Port 4202
Start-Sleep -Seconds 3
Write-Host "Starting Account (Angular) on port 4202..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectPath'; ng serve account --port 4202`""

# Start Billing (React) - Port 4203
Start-Sleep -Seconds 3
Write-Host "Starting Billing (React) on port 4203..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$projectPath'; nx serve projects/billing --port 4203`""

Write-Host ""
Write-Host "All projects started!" -ForegroundColor Green
Write-Host "Shell available at: http://localhost:4200" -ForegroundColor Yellow
Write-Host "Product available at: http://localhost:4201" -ForegroundColor Yellow
Write-Host "Account available at: http://localhost:4202" -ForegroundColor Yellow
Write-Host "Billing available at: http://localhost:4203" -ForegroundColor Yellow
Write-Host ""
Write-Host "Click 'bill' in the navigation to load the Billing project" -ForegroundColor Yellow
