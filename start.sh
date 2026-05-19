#!/bin/bash

# Classical Arabic Roadmap - Startup Script
# This script starts both frontend and backend servers

echo "🌟 Classical Arabic Scholar Roadmap"
echo "======================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Install backend dependencies if needed
if [ ! -d "backend/node_modules" ]; then
    echo -e "${BLUE}📦 Installing backend dependencies...${NC}"
    cd backend
    npm install
    cd ..
    echo ""
fi

# Install frontend dependencies if needed
if [ ! -d "frontend/node_modules" ]; then
    echo -e "${BLUE}📦 Installing frontend dependencies...${NC}"
    cd frontend
    npm install
    cd ..
    echo ""
fi

# Create pdfs folder if it doesn't exist
if [ ! -d "pdfs" ]; then
    echo -e "${BLUE}📁 Creating pdfs folder...${NC}"
    mkdir -p pdfs
    echo "📝 Note: Add your PDF files to the pdfs/ folder"
    echo ""
fi

echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo -e "${YELLOW}Starting servers...${NC}"
echo ""
echo -e "${BLUE}Backend Server${NC}: http://localhost:5000"
echo -e "${BLUE}Frontend App${NC}: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Check if concurrently is installed globally
if command -v concurrently &> /dev/null; then
    concurrently "cd backend && npm start" "cd frontend && npm start"
else
    # Start services in parallel without concurrently
    echo "Starting backend..."
    cd backend
    npm start &
    BACKEND_PID=$!
    cd ..

    echo "Starting frontend..."
    cd frontend
    npm start &
    FRONTEND_PID=$!
    cd ..

    # Handle Ctrl+C gracefully
    trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null" INT

    # Wait for both processes
    wait
fi
