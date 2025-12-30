@echo off
title TypoMaster - Quick Start
color 0A

echo.
echo  ████████╗██╗   ██╗██████╗  ██████╗ ███╗   ███╗ █████╗ ███████╗████████╗███████╗██████╗ 
echo  ╚══██╔══╝╚██╗ ██╔╝██╔══██╗██╔═══██╗████╗ ████║██╔══██╗██╔════╝╚══██╔══╝██╔════╝██╔══██╗
echo     ██║    ╚████╔╝ ██████╔╝██║   ██║██╔████╔██║███████║███████╗   ██║   █████╗  ██████╔╝
echo     ██║     ╚██╔╝  ██╔═══╝ ██║   ██║██║╚██╔╝██║██╔══██║╚════██║   ██║   ██╔══╝  ██╔══██╗
echo     ██║      ██║   ██║     ╚██████╔╝██║ ╚═╝ ██║██║  ██║███████║   ██║   ███████╗██║  ██║
echo     ╚═╝      ╚═╝   ╚═╝      ╚═════╝ ╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝   ╚═╝   ╚══════╝╚═╝  ╚═╝
echo.
echo                           Made by Yash Vijay
echo.
echo ==========================================
echo Starting TypoMaster Application...
echo ==========================================
echo.

REM Check if MongoDB is needed
echo [INFO] Checking MongoDB...
powershell -Command "try { $result = Invoke-RestMethod -Uri 'http://localhost:27017' -ErrorAction Stop } catch { if ($_.Exception.Message -like '*looks like*') { exit 0 } else { exit 1 } }" >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] MongoDB not running. Attempting to start...
    echo.
    echo Trying: docker-compose up -d
    docker-compose up -d >nul 2>&1
    if %errorlevel% neq 0 (
        echo [WARNING] Docker not available or failed
        echo Please start MongoDB manually:
        echo   - Windows Service: net start MongoDB
        echo   - Manual: mongod --dbpath C:\data\db
        echo   - Docker: docker-compose up -d
        echo.
        echo Press any key to continue anyway, or Ctrl+C to abort...
        pause >nul
    ) else (
        echo [OK] MongoDB container started
    )
) else (
    echo [OK] MongoDB is running
)
echo.

REM Start backend server
echo [1/2] Starting Backend Server...
echo Location: http://localhost:5000
echo.
start "TypoMaster Backend" cmd /k "cd backend && echo Starting backend... && npm.cmd start"
timeout /t 3 /nobreak >nul

REM Start frontend server
echo [2/2] Starting Frontend Server...
echo Location: http://localhost:5173
echo.
start "TypoMaster Frontend" cmd /k "cd frontend && echo Starting frontend... && npm.cmd run dev"

echo.
echo ==========================================
echo TypoMaster is starting!
echo ==========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Mobile Access:
echo   1. Run: ipconfig
echo   2. Find your IPv4 address (e.g., 192.168.1.100)
echo   3. On mobile: http://YOUR_IP:5173
echo.
echo Waiting 5 seconds then opening browser...
timeout /t 5 /nobreak
start http://localhost:5173
echo.
echo [OK] TypoMaster should open in your browser shortly!
echo.
echo To stop servers: Close the Backend and Frontend terminal windows
echo.
pause
