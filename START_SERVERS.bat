@echo off
echo Starting AutoAid Backend Server...
start cmd /k "cd server && npm install && npm run dev"
timeout /t 3
echo Starting AutoAid Frontend...
start cmd /k "npm run dev"
echo.
echo Both servers are starting...
echo Backend: http://localhost:3001
echo Frontend: http://localhost:5173
pause
