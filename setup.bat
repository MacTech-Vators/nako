@echo off
REM Nako Shuttle System Setup Script for Windows

echo 🚀 Starting Nako Shuttle System Setup...

REM Check Node.js
echo Checking Node.js installation...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js is not installed. Please install Node.js 16+ first.
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION% found

REM Setup Backend
echo Setting up Backend...
cd backend
call npm install
if not exist .env (
    copy .env.example .env
)
echo ✓ Backend configured
cd ..

REM Setup Frontend
echo Setting up Frontend...
cd frontend
call npm install
(
    echo REACT_APP_API_URL=http://localhost:5000/api
) > .env.local
echo ✓ Frontend configured
cd ..

REM Setup Mobile
echo Setting up Mobile...
cd mobile
call npm install
echo ✓ Mobile configured
cd ..

echo ✓ Setup complete!
echo Next steps:
echo 1. Update backend\.env with your database credentials
echo 2. Run 'npm run dev' in the backend directory
echo 3. Run 'npm start' in the frontend directory
echo 4. For mobile: 'npm run android' or 'npm run ios'
