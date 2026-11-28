@echo off
rem Installs the Windows Arabic text-recognition (OCR) language so Mohdaly for Glass can read Arabic on sketches.
net session >nul 2>&1 || (powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs" & exit /b)
powershell -NoProfile -ExecutionPolicy Bypass -Command "$c = Get-WindowsCapability -Online | Where-Object { $_.Name -like 'Language.OCR*ar-SA*' } | Select-Object -First 1; if (-not $c) { Write-Host 'This Windows edition does not offer the Arabic OCR package. Add Arabic in Settings - Time and language - Language.' } elseif ($c.State -eq 'Installed') { Write-Host 'Arabic OCR is already installed.' } else { Add-WindowsCapability -Online -Name $c.Name; Write-Host 'Done. Restart Mohdaly for Glass.' }"
pause
