#!/bin/bash

# ==============================================================
# AURA Semantic Hiring System - Unix/Linux Startup Script
# ==============================================================
# This script starts both the frontend (Node.js) and backend (Python)
# servers for the semantic hiring application.

set -e

echo ""
echo "╔══════════════════════════════════════════════════════════╗"
echo "║   AURA - Semantic Hiring Intelligence System              ║"
echo "║   Starting both Frontend and Backend...                   ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ ERROR: Node.js is not installed"
    echo "   Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ ERROR: Python 3 is not installed"
    echo "   Please install Python from https://python.org/"
    exit 1
fi

echo "✅ Node.js and Python found"

# Install frontend dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo ""
    echo "Installing frontend dependencies..."
    npm install
fi

# Check and setup Python backend if needed
if [ ! -d "backend/venv" ]; then
    echo ""
    echo "Setting up Python virtual environment..."
    cd backend
    python3 -m venv venv
    source venv/bin/activate
    echo "Installing backend dependencies..."
    pip install -r requirements.txt
    cd ..
fi

# Source the virtual environment
cd backend
source venv/bin/activate
cd ..

echo ""
echo "════════════════════════════════════════════════════════════"
echo "Starting servers..."
echo "════════════════════════════════════════════════════════════"
echo ""
echo "🚀 Frontend: http://localhost:3000"
echo "🔌 Backend API: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop servers"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Stopping servers..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true
    exit 0
}

# Set trap to cleanup on exit
trap cleanup EXIT INT TERM

# Start backend in background
python -m uvicorn backend.api:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 2

# Start frontend in background
npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Both servers are starting..."
echo "   Frontend will be available at http://localhost:3000"
echo "   Backend API is running at http://localhost:8000"
echo ""

# Wait for background processes
wait
