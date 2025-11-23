@echo off
echo ========================================
echo   Starting AutoAid Backend Server
echo ========================================
echo.
cd server
echo Installing dependencies...
call npm install
echo.
echo Starting server on http://localhost:3001
echo.
call npm run dev
pause
