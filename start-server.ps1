# PowerShell script to start a local web server
Write-Host "Starting Local Web Server..." -ForegroundColor Green
Write-Host ""
Write-Host "The chatbot will be available at: http://localhost:8000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Try Python first
try {
    python -m http.server 8000
} catch {
    # If Python fails, try Node.js http-server
    try {
        Write-Host "Python not found. Trying Node.js..." -ForegroundColor Yellow
        npx --yes http-server -p 8000
    } catch {
        Write-Host "Error: Neither Python nor Node.js found." -ForegroundColor Red
        Write-Host "Please install Python or Node.js to run a local server." -ForegroundColor Red
        Read-Host "Press Enter to exit"
    }
}

