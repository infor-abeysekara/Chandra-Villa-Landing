@echo off
echo ===================================================
echo   Creating cPanel Deployment Zip for Chandra Villa
echo ===================================================
echo.

echo 1. Building the Next.js project...
call npm run build
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Build failed! Please fix the errors before deploying.
    pause
    exit /b %errorlevel%
)

echo.
echo 2. Preparing files for cPanel...
if exist cpanel_temp rmdir /s /q cpanel_temp
mkdir cpanel_temp

echo Copying required files...
xcopy /E /I /Q .next cpanel_temp\.next > nul
xcopy /E /I /Q public cpanel_temp\public > nul
xcopy /E /I /Q images cpanel_temp\images > nul
copy package.json cpanel_temp\ > nul
copy package-lock.json cpanel_temp\ > nul
copy next.config.mjs cpanel_temp\ > nul

echo.
echo 3. Creating cpanel_deploy.zip...
if exist cpanel_deploy.zip del cpanel_deploy.zip
powershell -Command "Compress-Archive -Path cpanel_temp\* -DestinationPath cpanel_deploy.zip -Force"

echo.
echo 4. Cleaning up temporary files...
rmdir /s /q cpanel_temp

echo.
echo ===================================================
echo SUCCESS! 
echo You can now upload 'cpanel_deploy.zip' to your cPanel.
echo (Inside cPanel, extract it and run 'npm install' then 'npm start')
echo ===================================================
pause
