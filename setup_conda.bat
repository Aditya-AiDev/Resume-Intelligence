@echo off
echo ========================================
echo Resume Intelligence Setup (Conda)
echo ========================================
echo.

echo [1/2] Setting up Backend with Conda...
cd backend
echo Creating conda environment...
conda env create -f environment.yml
echo Backend setup complete!
cd ..
echo.

echo [2/2] Setting up Frontend...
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
echo    conda activate resume_intelligence
echo    python app.py
echo.
echo 2. Start Frontend (in new terminal):
echo    cd frontend
echo    npm start
echo.
pause
