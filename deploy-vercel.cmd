@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get the LTS version from https://nodejs.org then run this again. & pause & exit /b 1)
call npx --yes vercel@latest whoami >nul 2>nul || call npx --yes vercel@latest login
if not exist ".vercel\project.json" (
  echo Linking this folder to Vercel project "anitaxfly"...
  call npx --yes vercel@latest link --yes --project anitaxfly --scope anita-ee11
)
echo Deploying Adventure OS to Vercel (team ANITA)...
call npx --yes vercel@latest deploy --prod --yes --scope anita-ee11
echo.
echo Done. Copy the "Production" URL above and send it to Claude.
pause
