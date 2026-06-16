@echo off
echo ========================================
echo Resume Intelligence Setup
echo ========================================
echo.

echo [1/4] Setting up Backend...
cd backend
echo Creating virtual environment...
python -m venv venv
echo Activating virtual environment...
call venv\Scripts\activate
echo Installing Python dependencies...
pip install -r requirements.txt
cd ..
echo Backend setup complete!
echo.

echo [2/4] Setting up Frontend...
cd frontend
echo Installing Node dependencies...
call npm install
cd ..
echo Frontend setup complete!
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To run the application:
echo.
echo 1. Start Backend:
echo    cd backend
echo    venv\Scripts\activate
echo    python app.py
echo.
echo 2. Start Frontend (in new terminal):
echo    cd frontend
echo    npm start
echo.
pause
