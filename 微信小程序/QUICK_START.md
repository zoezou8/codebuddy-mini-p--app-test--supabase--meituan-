# CloudBase 微信小程序集成项目 - 快速开始

## 项目信息

- **项目名称**: CloudBase 微信小程序全功能集成
- **AppID**: wx198ddac5c46d1344
- **环境 ID**: cloud1-1gcs61tp64834ac3
- **项目路径**: `d:/codebuddy/小程序  app  测试 supabase  APP/微信小程序/`

## 已完成的工作

✅ **项目结构初始化**
- 创建完整的小程序项目结构
- 配置 AppID 和环境 ID
- 创建四个核心页面（首页、数据库、云存储、云函数）

✅ **CloudBase 集成**
- 配置 CloudBase SDK 连接
- 创建工具类封装（cloudbase.js, util.js）
- 初始化云开发环境

✅ **数据库配置**
- 定义数据库集合结构
- 配置索引和权限
- 创建数据库操作接口

✅ **云函数部署**
- 创建 login 云函数（获取 openid）
- 创建 example 云函数（示例业务逻辑）
- 编写云函数部署文档

✅ **云存储配置**
- 配置存储权限规则
- 创建文件上传下载接口
- 编写云存储使用指南

✅ **身份认证集成**
- 实现微信小程序天然免登录机制
- 编写用户身份获取指南
- 配置数据库权限控制

✅ **测试文档**
- 编写完整的功能测试指南
- 提供测试报告模板
- 常见问题排查方案

## 下一步操作

### 1. 使用微信开发者工具打开项目

```bash
# Windows 命令行
"C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat" open --project "d:/codebuddy/小程序  app  测试 supabase  APP/微信小程序/"
```

或者手动操作：
1. 打开微信开发者工具
2. 选择"导入项目"
3. 项目目录：`d:/codebuddy/小程序  app  测试 supabase  APP/微信小程序/`
4. AppID：wx198ddac5c46d1344

### 2. 部署云函数

在微信开发者工具中：
1. 找到 `cloudfunctions/login` 文件夹
2. 右键点击，选择"上传并部署：云端安装依赖"
3. 等待部署完成
4. 同样操作部署 `cloudfunctions/example`

### 3. 创建数据库集合

1. 打开 CloudBase 控制台：
   https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/db/doc

2. 创建以下集合：
   - `test` - 测试数据
   - `users` - 用户信息
   - `files` - 文件记录

3. 配置权限（开发环境可选择"所有用户可读写"）

### 4. 测试功能

参考 `test/README.md` 中的测试指南，逐项测试所有功能：
- CloudBase 连接
- 数据库增删查
- 云存储上传下载
- 云函数调用

## 项目结构

```
微信小程序/
├── app.js                    # 小程序入口
├── app.json                  # 全局配置
├── app.wxss                  # 全局样式
├── sitemap.json              # 站点地图
├── project.config.json       # 项目配置
├── cloudbaserc.json          # CloudBase 配置
├── README.md                 # 项目说明
├── QUICK_START.md            # 快速开始（本文件）
├── cloudfunctions/           # 云函数
│   ├── login/                # 登录云函数
│   ├── example/              # 示例云函数
│   └── README.md            # 云函数部署文档
├── miniprogram/              # 小程序代码
│   ├── pages/                # 页面
│   │   ├── index/            # 首页
│   │   ├── database/         # 数据库页面
│   │   ├── storage/          # 云存储页面
│   │   └── cloudfunc/        # 云函数页面
│   └── utils/                # 工具类
│       ├── cloudbase.js      # CloudBase 封装
│       └── util.js           # 通用工具
├── database/                 # 数据库配置
│   ├── collections.json      # 集合定义
│   └── README.md            # 数据库说明
├── storage/                  # 云存储配置
│   └── README.md            # 云存储说明
├── auth/                     # 身份认证
│   └── README.md            # 认证说明
├── test/                     # 测试指南
│   └── README.md            # 测试文档
└── images/                   # 图标资源
    └── README.md            # 图标说明
```

## 功能说明

### 首页
- 显示 CloudBase 连接状态
- 显示环境信息
- 展示所有功能模块

### 数据库页面
- 添加数据到 CloudBase 数据库
- 查询用户数据
- 删除数据

### 云存储页面
- 上传图片到云存储
- 下载图片到本地
- 查看已上传文件

### 云函数页面
- 获取用户 openid
- 调用示例云函数
- 查看云函数返回结果

## CloudBase 控制台

- **总览**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/overview
- **数据库**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/db/doc
- **云函数**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/scf
- **云存储**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/storage
- **身份认证**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/identity

## 重要提示

### ⚠️ 身份认证

**微信小程序云开发天然免登录，无需创建登录页面！**

- 用户身份通过云函数中的 `cloud.getWXContext().OPENID` 自动获取
- 前端无法直接获取 openid，必须通过云函数
- 用户数据基于 openid 进行关联

### ⚠️ TabBar 图标

当前 TabBar 图标暂时使用微信默认图标。

如果需要自定义图标：
1. 下载图标到 `images/` 目录
2. 图标尺寸：81px * 81px
3. 格式：PNG
4. 颜色：普通状态灰色 (#888888)，选中状态绿色 (#07C160)
5. 修改 `app.json` 中的 iconPath 配置

### ⚠️ 云函数部署

首次部署云函数时：
1. 建议通过微信开发者工具手动部署
2. 选择"上传并部署：云端安装依赖"
3. 等待部署完成（约 1-2 分钟）

某些云函数（如微信步数解密）需要特殊权限，建议手动部署一次。

## 文档索引

| 文档 | 说明 |
|-----|------|
| README.md | 项目详细说明 |
| QUICK_START.md | 快速开始（本文件） |
| cloudfunctions/README.md | 云函数部署指南 |
| database/README.md | 数据库配置说明 |
| storage/README.md | 云存储配置说明 |
| auth/README.md | 身份认证说明 |
| test/README.md | 功能测试指南 |

## 技术支持

- CloudBase 文档：https://docs.cloudbase.net/
- 微信小程序文档：https://developers.weixin.qq.com/miniprogram/dev/framework/
- 微信云开发文档：https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html

## 常见问题

### 1. CloudBase 连接失败

检查 app.js 中的环境 ID 是否正确：
```javascript
wx.cloud.init({
  env: 'cloud1-1gcs61tp64834ac3',
  traceUser: true
});
```

### 2. 云函数调用失败

确认云函数已部署成功，在云函数列表中查看。

### 3. 数据库操作失败

确认数据库集合已创建，检查权限配置。

### 4. 图片上传失败

确认云存储服务已开启，检查存储权限配置。

## 下一步建议

1. **测试所有功能**
   - 参考 `test/README.md` 进行功能测试
   - 填写测试报告

2. **自定义开发**
   - 根据业务需求修改页面代码
   - 添加新的云函数
   - 扩展数据库集合

3. **权限配置**
   - 生产环境使用严格的数据库权限
   - 配置云存储权限规则
   - 设置访问控制

4. **性能优化**
   - 添加数据库索引
   - 优化云函数代码
   - 使用 CDN 加速

## 项目完成情况

✅ 所有核心功能已完成
✅ 所有文档已编写
✅ 项目结构完整
✅ 可以直接运行测试

现在可以使用微信开发者工具打开项目，开始测试和使用！
