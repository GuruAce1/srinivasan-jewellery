@echo off
echo ===================================================
echo   Srinivasan Jewellery Website - Git Push Script
echo ===================================================
echo.
echo Make sure Git is installed on your system!
echo Download from: https://git-scm.com/
echo.
pause

echo Initializing local repository...
git init
git add .
git commit -m "Initial commit of Srinivasan Jewellery website with premium assets"
git branch -M main

echo.
echo Creating a repository on GitHub:
echo Please make sure you have created a repository named "srinivasan-jewellery"
echo under your GitHub profile: https://github.com/GuruAce1
echo.
set /p RepoURL="Press Enter to use default 'https://github.com/GuruAce1/srinivasan-jewellery.git' or enter your repo URL: "
if "%RepoURL%"=="" set RepoURL=https://github.com/GuruAce1/srinivasan-jewellery.git

git remote add origin %RepoURL%
echo Pushing to GitHub...
git push -u origin main

echo.
echo ===================================================
echo Done! Please check https://github.com/GuruAce1/srinivasan-jewellery
echo ===================================================
pause
