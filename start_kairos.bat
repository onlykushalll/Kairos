@echo off
echo Starting Kairos...
cd /d C:\Users\Default.L-HCG-9FVVGS3\OneDrive\Desktop\Kairos


REM Start backend server
start "Kairos Backend" cmd /c "python server.py"
timeout /t 5 /nobreak >nul

REM Start frontend (dev mode)
cd app
start "Kairos App" cmd /c "npm run dev"

echo Kairos starting — backend on ws://localhost:8765, app launching...
