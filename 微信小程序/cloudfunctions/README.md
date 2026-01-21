# 云函数部署说明

本目录包含 CloudBase 云函数代码，需要在微信开发者工具中部署。

## 云函数列表

### 1. login 云函数
- **功能**: 获取用户的 openid、appid、unionid
- **路径**: `login/index.js`
- **使用场景**: 用户身份识别、数据关联

#### 调用示例
```javascript
const res = await wx.cloud.callFunction({
  name: 'login',
  data: {}
});
console.log(res.result.openid);
```

#### 返回结果
```json
{
  "openid": "用户 openid",
  "appid": "小程序 appid",
  "unionid": "用户 unionid（如果已绑定）"
}
```

### 2. example 云函数
- **功能**: 示例云函数，演示数据库操作
- **路径**: `example/index.js`
- **使用场景**: 测试云函数调用、查询数据库

#### 调用示例
```javascript
const res = await wx.cloud.callFunction({
  name: 'example',
  data: {
    message: 'Hello CloudBase!'
  }
});
console.log(res.result);
```

#### 返回结果
```json
{
  "code": 0,
  "message": "云函数调用成功",
  "data": {
    "openid": "用户 openid",
    "appid": "小程序 appid",
    "request": {
      "message": "Hello CloudBase!"
    },
    "testCount": 5
  }
}
```

## 部署步骤

### 方法一：通过微信开发者工具部署（推荐）

1. **打开项目**
   - 在微信开发者工具中打开项目
   - 确保项目配置正确（AppID 已配置）

2. **部署云函数**
   - 在左侧目录树中找到 `cloudfunctions/login` 文件夹
   - 右键点击，选择"上传并部署：云端安装依赖"
   - 等待部署完成（约 1-2 分钟）
   - 同样操作部署 `cloudfunctions/example`

3. **验证部署**
   - 部署成功后，在云函数列表中可以看到已部署的函数
   - 可以在"云开发" -> "云函数"页面查看

### 方法二：通过 CloudBase CLI 部署

```bash
# 安装 CloudBase CLI
npm install -g @cloudbase/cli

# 登录 CloudBase
cloudbase login

# 部署所有云函数
cloudbase functions:deploy cloudfunctions/login
cloudbase functions:deploy cloudfunctions/example
```

## 云函数开发

### 基础结构

```javascript
// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  // 业务逻辑
  return {
    openid: wxContext.OPENID,
    appid: wxContext.APPID,
    unionid: wxContext.UNIONID
  };
};
```

### 获取用户身份

```javascript
const wxContext = cloud.getWXContext();
const openid = wxContext.OPENID;
const appid = wxContext.APPID;
const unionid = wxContext.UNIONID;
```

### 数据库操作

```javascript
const db = cloud.database();

// 查询数据
const result = await db.collection('test').get();

// 添加数据
await db.collection('test').add({
  data: {
    content: '测试',
    createTime: new Date()
  }
});
```

### 调用微信 API

需要先在 `config.json` 中配置权限：

```json
{
  "permissions": {
    "openapi": [
      "werun.getWeRunData"
    ]
  }
}
```

然后在代码中使用：

```javascript
const result = await cloud.openapi.werun.getWeRunData({
  startDate: '2024-01-01',
  endDate: '2024-01-31'
});
```

## 云函数权限配置

### config.json 说明

```json
{
  "permissions": {
    "openapi": [
      "werun.getWeRunData",
      "user.getPhoneNumber"
    ]
  }
}
```

### 常用微信 API 权限

| API 名称 | 权限标识 | 说明 |
|---------|---------|------|
| 微信步数 | werun.getWeRunData | 获取用户微信步数 |
| 手机号 | user.getPhoneNumber | 获取用户手机号 |
| 内容安全 | security.imgSecCheck | 图片内容安全检测 |
| 模板消息 | subscribeMessage.send | 发送订阅消息 |

## 云函数最佳实践

1. **权限最小化**
   - 只请求必要的权限
   - 生产环境避免使用 admin 权限

2. **错误处理**
   - 使用 try-catch 捕获异常
   - 返回统一的错误格式

3. **日志记录**
   - 使用 console.log 记录关键信息
   - 在云函数控制台查看日志

4. **性能优化**
   - 避免不必要的数据库查询
   - 合理使用缓存
   - 注意超时时间限制

## 常见问题

### 1. 云函数调用失败

**原因**：
- 云函数未部署或部署失败
- 环境配置错误
- 权限不足

**解决方案**：
- 检查云函数是否部署成功
- 确认环境 ID 配置正确
- 检查用户权限配置

### 2. 获取 openid 失败

**原因**：
- 未在微信开发者工具中打开调试模式
- 云函数配置错误

**解决方案**：
- 确保使用微信开发者工具测试
- 检查 cloud.init() 配置

### 3. 云函数超时

**原因**：
- 数据库查询时间过长
- 第三方 API 调用慢

**解决方案**：
- 优化数据库查询
- 添加索引
- 设置合理的超时时间

### 4. 权限不足

**原因**：
- 云函数缺少必要权限
- config.json 配置错误

**解决方案**：
- 在 config.json 中添加所需权限
- 通过微信开发者工具重新部署

## 云函数控制台

- **云函数列表**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/scf
- **日志查询**: 在云函数详情页查看
- **监控统计**: 查看调用次数、成功率等

## 注意事项

1. **重要**：某些云函数（如微信步数解密）需要特殊权限，建议通过微信开发者工具手动部署一次以获取完整权限。

2. **环境变量**：使用 `cloud.DYNAMIC_CURRENT_ENV` 而不是硬编码环境 ID，方便多环境切换。

3. **版本管理**：云函数支持版本管理，建议部署前先在测试环境验证。

4. **依赖安装**：使用"云端安装依赖"可以自动安装 package.json 中的依赖包。

5. **调试技巧**：在开发阶段可以使用"本地调试"功能，快速定位问题。
