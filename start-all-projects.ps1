# Kill any existing node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 3

# Change to project directory
Set-Location D:\micro-frontend-test\hello-mfe\mfe-demo

# Start all projects with concurrently
Write-Host "Starting all projects on ports 4200, 4201, 4202..."
npm run run:all
