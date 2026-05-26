#!/usr/bin/env powershell

# Start shell on port 4200 and billing on port 4204
concurrently `
  "ng serve shell --port 4200 --poll 2000" `
  "nx serve projects/billing --port 4204"
