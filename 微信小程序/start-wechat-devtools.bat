@echo off
echo ====================================
echo WeChat DevTools - Launcher
echo ====================================
echo.

echo Opening WeChat Developer Tools...
echo.

"C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat" open --project "%~dp0"

if %errorlevel% neq 0 (
    echo.
    echo [Error] Failed to open!
    echo.
    echo Possible reasons:
    echo 1. WeChat Developer Tools not installed
    echo 2. Incorrect path
    echo.
    echo Please check WeChat Developer Tools installation location
    pause
) else (
    echo.
    echo [Success] WeChat Developer Tools opened!
    echo.
    echo Project: Meituan Style E-commerce
    echo AppID: wx198ddac5c46d1344
    echo Environment: cloud1-1gcs61tp64834ac3
    echo.
    echo Completed Pages:
    echo   [OK] Home (Index)
    echo   [OK] Order Module (List, Detail)
    echo   [OK] Goods Module (List, Detail) - Meituan Style
    echo   [OK] Cart Module - Meituan Style
    echo   [OK] Checkout Module
    echo   [OK] User Center
    echo.
    pause
)
