@echo off
REM Classical Arabic Roadmap - Startup Script for Windows

echo.
echo 🌟 Classical Arabic Scholar Roadmap
echo ======================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

REM Install backend dependencies if needed
if not exist "backend\node_modules" (
    echo 📦 Installing backend dependencies...
    cd backend
    call npm install
    cd ..
    echo.
)

REM Install frontend dependencies if needed
if not exist "frontend\node_modules" (
    echo 📦 Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
    echo.
)

REM Create pdfs folder if it doesn't exist
if not exist "pdfs" (
    echo 📁 Creating pdfs folder...
    mkdir pdfs
    echo 📝 Note: Add your PDF files to the pdfs\ folder
    echo.
)

echo ✅ Setup complete!
echo.
echo Starting servers...
echo.
echo 🔵 Backend Server: http://localhost:5000
echo 🔵 Frontend App: http://localhost:3000
echo.
echo Press Ctrl+C to stop all servers
echo.

REM Start both servers
start cmd /k "cd backend && npm start"
start cmd /k "cd frontend && npm start"

echo Servers are starting in separate windows...
pause
