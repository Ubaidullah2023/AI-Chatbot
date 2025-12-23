@echo off
echo Starting Local Web Server...
echo.
echo The chatbot will be available at: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.
python -m http.server 8000
if errorlevel 1 (
    echo.
    echo Python not found. Trying alternative method...
    echo Please install Python or use a different HTTP server.
    pause
)

