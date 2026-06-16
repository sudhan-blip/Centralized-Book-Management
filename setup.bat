@echo off
echo ========================================
echo   CLMS - Centralized Library Management
echo   Setup Script
echo ========================================
echo.

:: Check MySQL
where mysql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] MySQL not found in PATH.
    echo Please install MySQL and run: mysql -u root -p ^< database/schema.sql
    echo.
    goto :skip_mysql
)

echo [1/4] Setting up MySQL database...
mysql -u root -p < database\schema.sql
if %ERRORLEVEL% EQU 0 (
    echo [OK] Database created and seeded successfully!
) else (
    echo [FAIL] Database setup failed. Please run manually:
    echo   mysql -u root -p ^< database/schema.sql
)

:skip_mysql

echo.
echo [2/4] Installing backend dependencies...
cd backend
call npm install
cd ..
echo [OK] Backend dependencies installed.

echo.
echo [3/4] Installing frontend dependencies...
cd frontend
call npm install
cd ..
echo [OK] Frontend dependencies installed.

echo.
echo [4/4] Setup Complete!
echo.
echo ========================================
echo   HOW TO RUN THE APPLICATION
echo ========================================
echo.
echo Step 1: Configure database
echo   - Edit backend\.env with your MySQL credentials
echo   - Make sure MySQL is running
echo   - Or run: mysql -u root -p ^< database\schema.sql
echo.
echo Step 2: Start Backend (Terminal 1)
echo   cd backend
echo   npm start
echo   Backend runs on: http://localhost:5000
echo.
echo Step 3: Start Frontend (Terminal 2)
echo   cd frontend
echo   npm start
echo   Frontend runs on: http://localhost:3000
echo.
echo ========================================
echo   ADMIN LOGIN
echo ========================================
echo   URL:    http://localhost:3000/admin/login
echo   Email:  admin@clms.edu
echo   Pass:   admin123
echo.
echo ========================================
pause