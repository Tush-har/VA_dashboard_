@echo off

echo Starting Backend...
start cmd /k "cd /d D:\tushar\frontend3\trident-video-analytics-backend\backend && call conda activate devserver && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

echo Starting Frontend...
start cmd /k "cd /d D:\tushar\frontend3\trident-access-portal && npm run dev"

echo Both frontend and backend are starting in new windows.
pause