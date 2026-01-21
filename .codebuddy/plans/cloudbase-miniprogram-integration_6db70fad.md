---
name: cloudbase-miniprogram-integration
overview: 在"微信小程序"目录下初始化微信小程序项目，并连接到 CloudBase 环境（cloud1-1gcs61tp64834ac3），配置所有 CloudBase 功能（NoSQL 数据库、云函数、云存储、身份认证、静态网站托管）。
design:
  architecture:
    framework: html
  styleKeywords:
    - WeChat Native
    - 简洁
    - 功能导向
  fontSystem:
    fontFamily: PingFang SC
    heading:
      size: 18px
      weight: 500
    subheading:
      size: 16px
      weight: 400
    body:
      size: 14px
      weight: 400
  colorSystem:
    primary:
      - "#07C160"
      - "#1AAD19"
    background:
      - "#F7F7F7"
      - "#FFFFFF"
    text:
      - "#333333"
      - "#888888"
    functional:
      - "#FA5151"
      - "#FFC300"
todos:
  - id: init-miniprogram
    content: 初始化微信小程序项目结构和配置文件
    status: completed
  - id: config-cloudbase
    content: 配置 CloudBase 环境连接和 SDK 集成
    status: completed
    dependencies:
      - init-miniprogram
  - id: setup-database
    content: 配置 NoSQL 数据库集合和索引
    status: completed
    dependencies:
      - config-cloudbase
  - id: create-cloudfunctions
    content: 创建并部署登录和示例云函数
    status: completed
    dependencies:
      - config-cloudbase
  - id: setup-storage
    content: 配置云存储权限和文件操作接口
    status: completed
    dependencies:
      - config-cloudbase
  - id: integrate-auth
    content: 集成微信小程序身份认证流程
    status: completed
    dependencies:
      - create-cloudfunctions
  - id: test-features
    content: 测试所有 CloudBase 功能模块
    status: completed
    dependencies:
      - setup-database
      - create-cloudfunctions
      - setup-storage
      - integrate-auth
---

## Product Overview

在"微信小程序"目录下创建并配置微信小程序项目，集成腾讯云 CloudBase 全功能服务，构建一个具备完整后端能力的云开发小程序应用。

## Core Features

- 初始化微信小程序基础项目结构和配置文件
- 集成 CloudBase SDK 并连接到指定环境（cloud1-1gcs61tp64834ac3）
- 配置 NoSQL 数据库：建立数据集合和索引
- 配置云函数：部署示例云函数并测试调用
- 配置云存储：设置存储桶和上传下载功能
- 配置身份认证：设置微信小程序登录流程
- 配置静态网站托管（如适用）

## Tech Stack

- 小程序框架：微信小程序原生开发框架
- 云服务：腾讯云 CloudBase
- 开发语言：JavaScript/TypeScript
- 数据库：NoSQL（MongoDB 兼容）

## Tech Architecture

### System Architecture

```mermaid
graph TD
    A[微信小程序前端] --> B[CloudBase SDK]
    B --> C[云数据库]
    B --> D[云函数]
    B --> E[云存储]
    B --> F[身份认证]
    B --> G[静态网站托管]
    F --> A
```

采用云开发架构，前端通过 CloudBase SDK 直接调用云端服务，无需自建服务器。

### Module Division

- **基础配置模块**：app.json、project.config.json、cloudbase 配置文件
- **数据库模块**：数据集合定义、数据库操作封装
- **云函数模块**：云端业务逻辑、API 接口封装
- **存储模块**：文件上传下载、CDN 配置
- **认证模块**：用户登录、会话管理、权限控制

### Data Flow

用户操作 → 小程序前端 → CloudBase SDK → CloudBase 云端服务 → 数据库/云函数/存储 → 返回结果 → 前端渲染

## Implementation Details

### Core Directory Structure

```
微信小程序/
├── app.js                    # 小程序入口文件
├── app.json                  # 全局配置
├── app.wxss                  # 全局样式
├── sitemap.json              # 站点地图配置
├── project.config.json       # 项目配置（包含 AppID）
├── cloudbaserc.json          # CloudBase 配置
├── cloudfunctions/           # 云函数目录
│   ├── login/                # 登录云函数
│   └── example/              # 示例云函数
├── miniprogram/              # 小程序前端代码
│   ├── pages/                # 页面
│   ├── components/           # 组件
│   ├── utils/                # 工具函数
│   └── cloudbase/            # CloudBase SDK 封装
└── database/                 # 数据库初始化脚本
    └── collections.json      # 集合定义
```

### Key Code Structures

**CloudBase 初始化配置**：

```javascript
// cloudbaserc.json
{
  "envId": "cloud1-1gcs61tp64834ac3",
  "$schema": "https://framework-1258016615.tcloudbaseapp.com/schema/latest.json",
  "version": "2.0",
  "framework": {
    "name": "微信小程序",
    "plugins": {}
  },
  "functionRoot": "./cloudfunctions"
}
```

**数据库操作封装**：

```javascript
// miniprogram/cloudbase/db.js
class Database {
  constructor() {
    this.db = wx.cloud.database();
    this._ = this.db.command;
  }

  async add(collection, data) {
    return await this.db.collection(collection).add({ data });
  }

  async get(collection, query = {}) {
    return await this.db.collection(collection).where(query).get();
  }
}
```

### Technical Implementation Plan

1. **项目初始化**：创建小程序基础目录结构，配置 AppID 和 project.config.json
2. **CloudBase 连接**：安装 CloudBase SDK，配置 cloudbaserc.json，建立环境连接
3. **数据库配置**：创建数据集合，设置索引，封装数据库操作
4. **云函数开发**：创建登录云函数和示例云函数，配置云函数权限
5. **云存储配置**：配置存储权限，封装文件上传下载接口
6. **认证集成**：实现微信小程序登录流程，获取用户信息和 openid
7. **测试验证**：测试各模块功能，确保 CloudBase 服务正常运行

本项目为微信小程序开发，使用原生小程序框架。UI 设计遵循微信小程序官方设计规范，简洁实用，功能导向。界面采用微信小程序标准组件，确保用户体验一致性和流畅性。