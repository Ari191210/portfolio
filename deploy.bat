@echo off
cd /d "%~dp0"
echo Pushing to GitHub...
git add .
git commit -m "update portfolio" 2>nul || echo (no changes to commit)
git push
echo.
echo Deploying to Vercel...
vercel --prod
echo.
echo Done! Live at https://aryamman-ojha.vercel.app
pause
