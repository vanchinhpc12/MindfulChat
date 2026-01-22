@echo off
echo Starting MindfulChat Local Server...
echo.
echo The application will open at: http://localhost:8000
echo Press Ctrl+C to stop the server
echo.
python -m http.server 8000
