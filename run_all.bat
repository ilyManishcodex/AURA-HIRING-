@echo off
REM ==============================================================
REM AURA Semantic Hiring System - Windows Startup Script
REM ==============================================================
REM This script starts both the frontend (Node.js) and backend (Python)
REM servers for the semantic hiring application.

echo.
echo ╔══════════════════════════════════════════════════════════╗
echo ║   AURA - Semantic Hiring Intelligence System              ║
echo ║   Starting both Frontend and Backend...                   ║
echo ╚══════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ ERROR: Node.js is not installed or not in PATH
    echo    Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ ERROR: Python is not installed or not in PATH
    echo    Please install Python from https://python.org/
    pause
    exit /b 1
)

echo ✅ Node.js and Python found

REM Install frontend dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo.
    echo Installing frontend dependencies...
    call npm install
    if errorlevel 1 (
        echo ❌ ERROR: Failed to install npm dependencies
        pause
        exit /b 1
    )
)

REM Check and setup Python backend if needed
if not exist "backend\venv" (
    echo.
    echo Setting up Python virtual environment...
    cd backend
    python -m venv venv
    call venv\Scripts\activate.bat
    echo Installing backend dependencies...
    pip install -r requirements.txt
    if errorlevel 1 (
        echo ❌ ERROR: Failed to install Python dependencies
        pause
        exit /b 1
    )
    cd ..
) else (
    REM Activate existing virtual environment
    cd backend
    call venv\Scripts\activate.bat
    cd ..
)

echo.
echo ════════════════════════════════════════════════════════════
echo Starting servers...
echo ════════════════════════════════════════════════════════════
echo.
echo 🚀 Frontend: http://localhost:3000
echo 🔌 Backend API: http://localhost:8000
echo.
echo Press Ctrl+C to stop servers
echo.

REM Start backend in a new window
start "AURA Backend API" cmd /k "cd /d "%~dp0" && backend\venv\Scripts\activate.bat && python -m uvicorn backend.api:app --reload --host 0.0.0.0 --port 8000"

REM Wait a moment for backend to start
timeout /t 2 /nobreak

REM Start frontend in a new window
start "AURA Frontend" cmd /k "npm start"

echo.
echo ✅ Both servers are starting...
echo    Frontend will open shortly at http://localhost:3000
echo    Backend API is running at http://localhost:8000
echo.
pause
