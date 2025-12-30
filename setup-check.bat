@echo off
echo ==========================================
echo TypoMaster Setup Verification
echo Made by Yash Vijay
echo ==========================================
echo.

echo [1/5] Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found! Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
) else (
    node --version
    echo [OK] Node.js installed
)
echo.

echo [2/5] Checking npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm not found!
    pause
    exit /b 1
) else (
    npm --version
    echo [OK] npm installed
)
echo.

echo [3/5] Checking MongoDB connection...
echo Attempting to connect to MongoDB...
powershell -Command "try { $result = Invoke-RestMethod -Uri 'http://localhost:27017' -ErrorAction Stop } catch { if ($_.Exception.Message -like '*looks like*') { exit 0 } else { exit 1 } }"
if %errorlevel% neq 0 (
    echo [WARNING] MongoDB might not be running on port 27017
    echo Please start MongoDB or Docker container:
    echo   - Windows: net start MongoDB
    echo   - Docker: docker-compose up -d
    echo.
) else (
    echo [OK] MongoDB is accessible
)
echo.

echo [4/5] Checking backend dependencies...
if exist "backend\node_modules\" (
    echo [OK] Backend dependencies installed
) else (
    echo [WARNING] Backend node_modules not found
    echo Run: cd backend ^&^& npm install
)
echo.

echo [5/5] Checking frontend dependencies...
if exist "frontend\node_modules\" (
    echo [OK] Frontend dependencies installed
) else (
    echo [WARNING] Frontend node_modules not found
    echo Run: cd frontend ^&^& npm install
)
echo.

echo ==========================================
echo Setup Verification Complete!
echo ==========================================
echo.
echo Next steps:
echo   1. Start MongoDB (if not running)
echo   2. cd backend ^&^& npm start
echo   3. Open new terminal: cd frontend ^&^& npm run dev
echo   4. Open browser: http://localhost:5173
echo.
echo For mobile access:
echo   1. Find your IP: ipconfig
echo   2. On mobile: http://YOUR_IP:5173
echo.
pause
