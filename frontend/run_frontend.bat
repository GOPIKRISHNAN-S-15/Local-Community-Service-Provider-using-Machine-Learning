@echo off
echo ============================================
echo   Starting Frontend Development Server
echo ============================================
echo.

if not exist "node_modules\" (
    echo ERROR: node_modules not found!
    echo Installing dependencies...
    npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
)

echo.
echo Starting React development server...
echo Frontend will be available at http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

npm start
