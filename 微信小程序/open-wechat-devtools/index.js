const { exec } = require('child_process');
const path = require('path');

// 微信开发者工具 CLI 路径
const CLI_PATH = '"C:\\Program Files (x86)\\Tencent\\微信web开发者工具\\cli.bat"';

// 项目路径
const PROJECT_PATH = 'd:/codebuddy/小程序  app  测试 supabase  APP/微信小程序/';

/**
 * 打开微信开发者工具并加载指定项目
 * @param {string} projectPath - 项目路径
 */
function openWeChatDevTools(projectPath) {
  console.log('正在启动微信开发者工具...');
  console.log(`项目路径: ${projectPath}`);
  
  // 构建命令
  const command = `${CLI_PATH} open --project "${projectPath}"`;
  
  console.log(`执行命令: ${command}`);
  
  // 执行命令
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('启动失败:', error);
      return;
    }
    
    if (stderr) {
      console.error('错误输出:', stderr);
      return;
    }
    
    console.log('启动成功!');
    console.log('微信开发者工具已打开，可以开始开发了。');
  });
}

// 启动开发者工具
openWeChatDevTools(PROJECT_PATH);
