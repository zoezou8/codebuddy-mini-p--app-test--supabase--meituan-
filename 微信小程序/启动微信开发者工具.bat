@echo off
echo ====================================
echo 微信小程序 - 启动脚本
echo ====================================
echo.

echo 正在打开微信开发者工具...
echo.

"C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat" open --project "%~dp0"

if %errorlevel% neq 0 (
    echo.
    echo [错误] 打开失败！
    echo.
    echo 可能的原因：
    echo 1. 微信开发者工具未安装
    echo 2. 路径不正确
    echo.
    echo 请检查微信开发者工具安装位置
    pause
) else (
    echo.
    echo [成功] 微信开发者工具已打开！
    echo.
    echo 项目：日常用品商城
    echo AppID：wx198ddac5c46d1344
    echo 环境：cloud1-1gcs61tp64834ac3
    echo.
    echo 已完成的页面：
    echo   ✅ 首页
    echo   ✅ 订单模块（列表、详情）
    echo   ✅ 商品模块（列表、详情）← 新建（美团风格）
    echo   ❌ 购物车模块
    echo   ❌ 结算模块
    echo   ❌ 用户中心
    echo.
    pause
)
