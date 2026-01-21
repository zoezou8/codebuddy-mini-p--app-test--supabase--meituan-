# CloudBase 微信小程序集成项目

## 项目简介

这是一个完整的 CloudBase 云开发小程序项目，集成了云数据库、云函数、云存储、身份认证等全部功能。

## 环境配置

- **AppID**: wx198ddac5c46d1344
- **环境 ID**: cloud1-1gcs61tp64834ac3
- **CloudBase 控制台**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3

## 项目结构

```
微信小程序/
├── app.js                    # 小程序入口文件
├── app.json                  # 全局配置
├── app.wxss                  # 全局样式
├── sitemap.json              # 站点地图配置
├── project.config.json       # 项目配置
├── cloudbaserc.json          # CloudBase 配置
├── cloudfunctions/           # 云函数目录
│   ├── login/                # 登录云函数（获取 openid）
│   └── example/              # 示例云函数
├── miniprogram/              # 小程序前端代码
│   ├── pages/                # 页面
│   │   ├── index/            # 首页
│   │   ├── database/         # 数据库页面
│   │   ├── storage/          # 云存储页面
│   │   └── cloudfunc/        # 云函数页面
│   └── utils/                # 工具函数
│       ├── cloudbase.js      # CloudBase SDK 封装
│       └── util.js           # 通用工具函数
└── images/                   # 图标资源（需要手动添加）
```

## 功能说明

### 1. 云数据库
- 支持数据的增删改查
- 自动获取用户身份（openid）
- 支持权限控制

### 2. 云函数
- 自动获取用户 openid
- 支持数据库操作
- 支持微信 API 调用

### 3. 云存储
- 文件上传下载
- CDN 加速
- 权限控制

### 4. 身份认证
- 微信小程序天然免登录
- 在云函数中通过 `cloud.getWXContext().OPENID` 获取用户身份
- 无需创建登录页面

## 使用说明

### 开发前准备

1. **安装微信开发者工具**
   - 下载地址：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html

2. **导入项目**
   - 打开微信开发者工具
   - 选择"导入项目"
   - 项目目录指向：`d:/codebuddy/小程序  app  测试 supabase  APP/微信小程序/`
   - AppID 已配置为：wx198ddac5c46d1344

3. **添加图标**
   - 按照图标要求下载 TabBar 图标到 `images/` 目录
   - 或暂时使用微信默认图标（需要注释掉 app.json 中的 iconPath）

### 部署云函数

1. 在微信开发者工具中，右键点击 `cloudfunctions/login` 目录
2. 选择"上传并部署：云端安装依赖"
3. 同样操作部署 `cloudfunctions/example`
4. 等待部署完成

### 创建数据库集合

1. 打开 CloudBase 控制台：https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/db/doc
2. 点击"添加集合"
3. 创建 `test` 集合（用于测试数据）

### 配置云存储

1. 打开 CloudBase 控制台：https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/storage
2. 确保云存储服务已开启
3. 根据需要配置存储权限

## 测试功能

1. **首页**：查看 CloudBase 连接状态和环境信息
2. **数据库**：测试数据的增删查功能
3. **云存储**：测试文件上传下载功能
4. **云函数**：测试云函数调用和 openid 获取

## 注意事项

### 重要：登录机制

**微信小程序云开发天然免登录，无需创建登录页面！**

- 用户身份通过云函数中的 `cloud.getWXContext().OPENID` 自动获取
- 前端无法直接获取 openid，必须通过云函数
- 用户数据基于 openid 进行关联

### 云函数权限

- 某些云函数（如微信步数解密）需要特殊权限
- 建议通过微信开发者工具手动部署一次以获取完整权限
- 如遇权限问题，请检查云函数的服务授权和 API 权限配置

### TabBar 图标

- 图标尺寸建议：81px * 81px
- 格式：PNG
- 颜色：普通状态灰色 (#888888)，选中状态绿色 (#07C160)
- 临时方案：注释掉 app.json 中的 iconPath 使用默认图标

## CloudBase 控制台入口

- **概览**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/overview
- **数据库**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/db/doc
- **云函数**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/scf
- **云存储**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/storage
- **身份认证**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/identity

## 技术支持

- CloudBase 文档：https://docs.cloudbase.net/
- 微信小程序文档：https://developers.weixin.qq.com/miniprogram/dev/framework/
- 微信云开发文档：https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html
