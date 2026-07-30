@echo off
echo ===================================================
echo   Creating Node.js cPanel Zip (with .next folder)
echo ===================================================
echo.

echo 1. Building the project locally...
call npm run build

echo.
echo 2. Preparing files...
if exist cpanel_temp rmdir /s /q cpanel_temp
mkdir cpanel_temp

echo Copying required files...
xcopy /E /I /Q .next cpanel_temp\.next > nul
xcopy /E /I /Q public cpanel_temp\public > nul
xcopy /E /I /Q src cpanel_temp\src > nul
if exist images xcopy /E /I /Q images cpanel_temp\images > nul
copy package.json cpanel_temp\ > nul
copy package-lock.json cpanel_temp\ > nul
copy next.config.mjs cpanel_temp\ > nul
copy server.js cpanel_temp\ > nul

echo.
echo Removing unnecessary cache files to reduce zip size...
if exist cpanel_temp\.next\cache rmdir /s /q cpanel_temp\.next\cache

echo.
echo 3. Creating cpanel_deploy_nodejs.zip...
if exist cpanel_deploy_nodejs.zip del cpanel_deploy_nodejs.zip
powershell -Command "Compress-Archive -Path cpanel_temp\* -DestinationPath cpanel_deploy_nodejs.zip -Force"

echo.
echo 4. Cleaning up temporary files...
rmdir /s /q cpanel_temp

echo.
echo ===================================================
echo SUCCESS! 
echo Created 'cpanel_deploy_nodejs.zip'
echo ===================================================
echo.
echo Deployment Instructions:
echo 1. Delete everything in your cPanel subdomain folder.
echo 2. Upload cpanel_deploy_nodejs.zip and Extract it.
echo 3. Go to "Setup Node.js App" in cPanel and Restart the app.
echo ===================================================
pause
