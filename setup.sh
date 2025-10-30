#!/bin/bash

echo "========================================"
echo "QuizFi Project Setup Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "[OK] Node.js detected:"
node --version
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "[ERROR] npm is not installed!"
    exit 1
fi

echo "[OK] npm detected:"
npm --version
echo ""

# Install dependencies
echo "========================================"
echo "Installing dependencies..."
echo "========================================"
npm install
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install dependencies"
    exit 1
fi

echo ""
echo "[OK] Dependencies installed successfully!"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "========================================"
    echo "Creating .env file..."
    echo "========================================"
    cp .env.example .env
    echo ""
    echo "[WARNING] Please edit .env file with your configuration!"
    echo ""
fi

# Compile contracts
echo "========================================"
echo "Compiling smart contracts..."
echo "========================================"
npm run compile
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to compile contracts"
    exit 1
fi

echo ""
echo "[OK] Contracts compiled successfully!"
echo ""

echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Edit .env with your API keys"
echo "2. Run: npm run deploy:testnet"
echo "3. Run: npm run dev"
echo ""
echo "For detailed instructions, see SETUP.md"
echo ""
