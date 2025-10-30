@echo off
echo ========================================
echo QuizFi Project Setup Script
echo ========================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js detected: 
node --version
echo.

:: Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed!
    pause
    exit /b 1
)

echo [OK] npm detected:
npm --version
echo.

:: Install dependencies
echo ========================================
echo Installing dependencies...
echo ========================================
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [OK] Dependencies installed successfully!
echo.

:: Check if .env exists
if not exist .env (
    echo ========================================
    echo Creating .env file...
    echo ========================================
    copy .env.example .env
    echo.
    echo [WARNING] Please edit .env file with your configuration!
    echo Press any key to open .env file...
    pause >nul
    notepad .env
)

echo.
echo ========================================
echo Compiling smart contracts...
echo ========================================
call npm run compile
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to compile contracts
    pause
    exit /b 1
)

echo.
echo [OK] Contracts compiled successfully!
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit .env with your API keys
echo 2. Run: npm run deploy:testnet
echo 3. Run: npm run dev
echo.
echo For detailed instructions, see SETUP.md
echo.
pause
