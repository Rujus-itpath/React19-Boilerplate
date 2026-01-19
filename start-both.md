@echo off
echo ========================================
echo   Starting Backend + Frontend
echo ========================================
echo.

cd /d "%~dp0"

echo Starting Backend Server...
start "Backend Server" cmd /k "cd ..\backend && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Frontend (React)...
start "React App" cmd /k "npm run dev"

echo.
echo ========================================
echo   Both servers are starting!
echo ========================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
echo.
echo Press any key to close this window...
pause >nul
