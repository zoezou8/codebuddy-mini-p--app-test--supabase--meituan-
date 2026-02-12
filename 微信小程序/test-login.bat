@echo off
echo 正在启动微信开发者工具测试登录页面...
echo.
echo 注意：登录页面已设置为首页，可以直接预览
echo.

REM 启动微信开发者工具
"C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat" open --project "d:\codebuddy\小程序  app  测试 supabase  APP\微信小程序\miniprogram"

echo.
echo 如果微信开发者工具未正确启动，请：
echo 1. 确认微信开发者工具已安装
echo 2. 检查安装路径是否正确
echo 3. 手动打开微信开发者工具，导入项目目录：
echo    d:\codebuddy\小程序  app  测试 supabase  APP\微信小程序\miniprogram
echo.
pause