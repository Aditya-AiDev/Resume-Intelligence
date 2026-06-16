@echo off
echo Starting Flask Backend Server with Conda...
cd backend
call conda activate resume_intelligence
python app.py
