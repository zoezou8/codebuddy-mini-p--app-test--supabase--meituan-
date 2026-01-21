# CloudBase 功能测试指南

本指南帮助您测试 CloudBase 的所有功能模块。

## 测试前准备

### 1. 安装微信开发者工具

下载地址：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html

### 2. 导入项目

1. 打开微信开发者工具
2. 选择"导入项目"
3. 项目目录：`d:/codebuddy/小程序  app  测试 supabase  APP/微信小程序/`
4. AppID：wx198ddac5c46d1344

### 3. 部署云函数

#### 方式一：微信开发者工具（推荐）

1. 在左侧目录树找到 `cloudfunctions/login`
2. 右键点击，选择"上传并部署：云端安装依赖"
3. 等待部署完成（约 1-2 分钟）
4. 同样操作部署 `cloudfunctions/example`

#### 方式二：CloudBase CLI

```bash
npm install -g @cloudbase/cli
cloudbase login
cloudbase functions:deploy cloudfunctions/login
cloudbase functions:deploy cloudfunctions/example
```

### 4. 创建数据库集合

1. 打开 CloudBase 控制台：
   https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/db/doc

2. 点击"添加集合"

3. 创建以下集合：
   - `test` - 测试数据集合
   - `users` - 用户信息集合
   - `files` - 文件记录集合

4. 配置权限（开发环境可选择"所有用户可读写"）

## 功能测试清单

### ✅ 测试 1：CloudBase 环境连接

**测试位置**：首页

**测试步骤**：
1. 打开微信开发者工具，编译运行项目
2. 查看"首页"页面
3. 确认显示环境 ID：`cloud1-1gcs61tp64834ac3`
4. 确认显示"✓ CloudBase 连接成功"

**预期结果**：
- 环境 ID 正确显示
- CloudBase 连接成功提示

**如果失败**：
- 检查 app.js 中的 wx.cloud.init() 配置
- 检查网络连接
- 查看控制台错误信息

---

### ✅ 测试 2：云数据库功能

**测试位置**：数据库页面

**测试步骤**：

#### 2.1 添加数据
1. 点击底部"数据库"标签
2. 在输入框输入测试内容，如："Hello CloudBase!"
3. 点击"添加数据"按钮
4. 观察 toast 提示和数据列表

**预期结果**：
- 显示"添加成功"提示
- 数据列表中新增一条记录
- 显示创建时间

#### 2.2 查询数据
1. 刷新页面或重新打开"数据库"页面
2. 查看数据列表

**预期结果**：
- 显示所有已添加的数据
- 数据按时间倒序排列

#### 2.3 删除数据
1. 点击某条数据的"删除"按钮
2. 确认删除

**预期结果**：
- 显示"删除成功"提示
- 数据从列表中移除

**如果失败**：
- 检查数据库集合是否创建
- 检查集合权限配置
- 查看控制台错误信息

---

### ✅ 测试 3：云存储功能

**测试位置**：云存储页面

**测试步骤**：

#### 3.1 上传图片
1. 点击底部"云存储"标签
2. 点击"选择图片上传"按钮
3. 选择一张图片
4. 等待上传完成

**预期结果**：
- 显示"上传中..."
- 上传成功后显示图片预览
- 显示"上传成功"提示

#### 3.2 下载图片
1. 在"已上传文件"列表中找到已上传的文件
2. 点击"下载"按钮
3. 确认保存到相册

**预期结果**：
- 显示"保存成功"提示
- 图片保存到手机相册

**如果失败**：
- 检查云存储服务是否开启
- 检查存储权限配置
- 检查网络连接

---

### ✅ 测试 4：云函数功能

**测试位置**：云函数页面

**测试步骤**：

#### 4.1 获取用户 OpenID
1. 点击底部"云函数"标签
2. 等待加载 OpenID

**预期结果**：
- 显示加载状态
- 加载成功后显示用户的 OpenID
- 格式：`oXXXXXXXXXXXXXXXXXXXXXXXX`

#### 4.2 调用示例云函数
1. 点击"调用示例云函数"按钮
2. 等待调用完成
3. 查看返回结果

**预期结果**：
- 显示"调用成功"提示
- 返回结果中包含：
  - `code: 0`
  - `message: "云函数调用成功"`
  - `data.openid`: 用户的 openid
  - `data.testCount`: 数据库记录数

#### 4.3 刷新 OpenID
1. 点击"刷新"按钮
2. 观察 OpenID 是否变化

**预期结果**：
- OpenID 保持不变（同一用户）
- 刷新提示正常

**如果失败**：
- 检查云函数是否部署成功
- 检查云函数代码是否正确
- 查看云函数日志

---

### ✅ 测试 5：身份认证（后台自动）

**测试说明**：身份认证是后台自动完成的，无需手动测试。

**验证方式**：
1. 在数据库页面添加数据
2. 在 CloudBase 控制台查看 `test` 集合
3. 确认每条记录都有 `_openid` 字段

**预期结果**：
- 每条记录都自动关联了用户的 openid
- 用户只能看到自己的数据（如果配置了权限）

---

## 性能测试

### 数据库性能

```javascript
// 批量插入测试
for (let i = 0; i < 100; i++) {
  await db.collection('test').add({
    data: {
      content: `测试数据 ${i}`,
      createTime: new Date()
    }
  });
}
```

**预期**：100 条数据插入时间 < 5 秒

### 云存储性能

上传不同大小的文件：
- 小文件（< 1MB）：应该在 2 秒内完成
- 大文件（1-5MB）：应该在 5 秒内完成

### 云函数性能

```javascript
// 连续调用 10 次
for (let i = 0; i < 10; i++) {
  await wx.cloud.callFunction({
    name: 'example',
    data: { index: i }
  });
}
```

**预期**：10 次调用总时间 < 10 秒

## 测试报告模板

测试完成后，可以填写以下测试报告：

```markdown
# CloudBase 功能测试报告

**测试日期**：YYYY-MM-DD
**测试环境**：cloud1-1gcs61tp64834ac3
**测试人**：姓名

## 测试结果

| 功能模块 | 测试结果 | 备注 |
|---------|---------|------|
| CloudBase 连接 | ✅ 通过 | / |
| 数据库 - 添加数据 | ✅ 通过 | / |
| 数据库 - 查询数据 | ✅ 通过 | / |
| 数据库 - 删除数据 | ✅ 通过 | / |
| 云存储 - 上传文件 | ✅ 通过 | / |
| 云存储 - 下载文件 | ✅ 通过 | / |
| 云函数 - 获取 OpenID | ✅ 通过 | / |
| 云函数 - 调用示例 | ✅ 通过 | / |
| 身份认证 | ✅ 通过 | / |

## 发现的问题

1. （无）
2. （无）

## 改进建议

1. （无）
2. （无）
```

## 常见问题排查

### 问题 1：CloudBase 连接失败

**可能原因**：
- 环境配置错误
- 网络问题
- AppID 配置错误

**排查步骤**：
1. 检查 app.js 中的环境 ID
2. 检查 project.config.json 中的 AppID
3. 查看控制台错误信息
4. 确认 CloudBase 环境存在

### 问题 2：云函数调用失败

**可能原因**：
- 云函数未部署
- 云函数代码错误
- 权限不足

**排查步骤**：
1. 确认云函数已部署成功
2. 查看云函数日志
3. 检查云函数代码语法
4. 确认云函数权限配置

### 问题 3：数据库操作失败

**可能原因**：
- 集合未创建
- 权限配置错误
- 数据格式错误

**排查步骤**：
1. 确认数据库集合已创建
2. 检查集合权限配置
3. 查看控制台错误信息
4. 检查数据格式

### 问题 4：云存储上传失败

**可能原因**：
- 云存储未开启
- 权限配置错误
- 文件过大

**排查步骤**：
1. 确认云存储服务已开启
2. 检查存储权限配置
3. 确认文件大小 < 5GB
4. 检查网络连接

## 测试完成后

### 1. 清理测试数据

```javascript
// 清空测试数据
const db = wx.cloud.database();
const res = await db.collection('test').get();

for (const item of res.data) {
  await db.collection('test').doc(item._id).remove();
}
```

### 2. 检查 CloudBase 控制台

- 数据库：确认数据正确存储
- 云函数：查看调用日志
- 云存储：查看上传的文件
- 监控：查看资源使用情况

### 3. 准备上线

- 修改权限配置为生产环境设置
- 添加必要的索引
- 配置 CDN 自定义域名（如需要）
- 设置告警规则

## 控制台链接

- **总览**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/overview
- **数据库**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/db/doc
- **云函数**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/scf
- **云存储**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/storage
- **监控**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/devops/log

## 技术支持

- CloudBase 文档：https://docs.cloudbase.net/
- 微信云开发文档：https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html
- 工单系统：https://console.cloud.tencent.com/workorder
