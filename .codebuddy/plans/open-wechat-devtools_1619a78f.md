---
name: open-wechat-devtools
overview: 在 Windows 系统上使用命令行打开微信开发者工具，加载现有的微信小程序项目，准备开始开发工作。
todos:
  - id: create-script
    content: 创建 Node.js 项目基础结构和 package.json
    status: completed
  - id: implement-logic
    content: 实现调用 CLI.bat 启动微信开发者工具的核心逻辑
    status: completed
    dependencies:
      - create-script
  - id: handle-path
    content: 处理项目路径中的空格和特殊字符
    status: completed
    dependencies:
      - implement-logic
  - id: add-error-handling
    content: 添加进程错误处理和日志输出
    status: completed
    dependencies:
      - implement-logic
  - id: test-execution
    content: 在本地运行脚本验证工具是否成功打开项目
    status: completed
    dependencies:
      - handle-path
      - add-error-handling
---

## Product Overview

开发一个命令行工具，用于在 Windows 系统上快速启动微信开发者工具并自动加载指定的微信小程序项目，简化开发准备流程。

## 核心功能

- 检测微信开发者工具安装路径
- 通过命令行启动开发者工具
- 自动传入项目路径参数
- 加载位于 d:/codebuddy/小程序  app  测试 supabase  APP/微信小程序/ 的现有项目

## 技术栈

- 开发语言: Node.js
- 运行环境: Windows CMD/PowerShell
- 依赖模块: child_process (Node.js 内置模块)

## 技术架构

### 系统架构

架构采用单脚本执行模式，直接通过 Node.js 子进程调用 Windows 系统命令启动微信开发者工具。

```mermaid
graph LR
    A[执行脚本] --> B[检测CLI路径]
    B --> C[启动微信开发者工具]
    C --> D[加载指定项目]
```

### 模块划分

- **路径检测模块**: 读取注册表或环境变量定位微信开发者工具 CLI 路径
- **进程启动模块**: 使用 child_process.exec 或 spawn 启动外部程序

### 数据流

脚本执行 -> 读取配置/硬编码路径 -> 构建启动命令 -> 调用系统 API -> 打开应用

## 实现细节

### 核心目录结构

```
open-wechat-devtools/
├── index.js           # 主入口文件，包含启动逻辑
├── package.json       # 项目配置文件
└── README.md          # 使用说明文档
```

### 关键代码结构

**启动函数接口**: 封装启动逻辑，接收项目路径作为参数。

```javascript
// 关键函数签名
function openWeChatDevTools(projectPath) {
  // 实现启动逻辑
}
```

**核心逻辑**: 通过 child_process 调用微信开发者工具的 CLI 命令行接口。

```javascript
const { exec } = require('child_process');
const cliPath = '"C:\\Program Files (x86)\\Tencent\\微信web开发者工具\\cli.bat"';
const projectPath = 'd:/codebuddy/小程序  app  测试 supabase  APP/微信小程序/';
exec(`${cliPath} -o ${projectPath}`);
```

### 技术实施计划

1. **问题陈述**: Windows 下需要通过特定命令行接口启动带参数的 GUI 应用
2. **解决方案**: 查找微信开发者工具安装目录下的 cli.bat 文件并执行
3. **关键技术**: Node.js child_process 模块，Windows 路径处理
4. **实施步骤**:

- 创建基本的 Node.js 脚本框架
- 实现路径拼接逻辑，处理 Windows 路径中的空格
- 使用 exec 调用 CLI 命令
- 添加错误处理和输出重定向

5. **测试策略**: 在目标 Windows 环境下手动运行脚本，验证开发者工具是否成功打开并加载正确项目