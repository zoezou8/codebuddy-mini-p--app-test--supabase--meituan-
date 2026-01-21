# 微信小程序身份认证说明

**重要：微信小程序云开发天然免登录，无需创建登录页面！**

## 核心概念

微信小程序云开发的身份认证机制与传统 Web 应用不同：

1. **无需登录页面**：用户无需输入账号密码
2. **自动身份识别**：基于微信账号自动识别用户
3. **openid 作为唯一标识**：通过 openid 关联用户数据
4. **云函数中获取身份**：前端无法直接获取 openid

## 认证流程

```mermaid
graph TD
    A[用户打开小程序] --> B[自动登录]
    B --> C[微信服务器验证]
    C --> D[CloudBase 获取 openid]
    D --> E[返回用户身份]
    E --> F[前端完成初始化]
```

## 获取用户身份

### 方法一：通过云函数获取 openid（推荐）

```javascript
// 调用 login 云函数
const res = await wx.cloud.callFunction({
  name: 'login',
  data: {}
});

const openid = res.result.openid;
console.log('用户 openid:', openid);
```

### 云函数实现

```javascript
// cloudfunctions/login/index.js
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  return {
    openid: wxContext.OPENID,
    appid: wxContext.APPID,
    unionid: wxContext.UNIONID
  };
};
```

## 用户数据管理

### 数据库关联用户

所有用户数据通过 `_openid` 字段自动关联：

```javascript
// 添加用户数据
await db.collection('users').add({
  data: {
    nickname: '用户昵称',
    avatar: '头像 URL',
    createTime: new Date()
    // _openid 字段会自动添加
  }
});

// 查询当前用户的数据
const res = await db.collection('users')
  .where({
    // 无需手动指定 openid，CloudBase 自动过滤当前用户
  })
  .get();
```

### 权限控制

```json
// 集合权限配置
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

这样配置后，用户只能访问自己创建的数据。

## 完整示例

### 1. 用户信息存储

```javascript
// pages/user/user.js
Page({
  data: {
    userInfo: null,
    openid: null
  },

  onLoad() {
    this.getUserInfo();
  },

  // 获取用户信息
  async getUserInfo() {
    try {
      // 1. 获取 openid
      const loginRes = await wx.cloud.callFunction({
        name: 'login',
        data: {}
      });
      
      const openid = loginRes.result.openid;
      this.setData({ openid });
      
      // 2. 查询用户信息
      const db = wx.cloud.database();
      const userRes = await db.collection('users').get();
      
      if (userRes.data.length > 0) {
        // 用户已存在
        this.setData({
          userInfo: userRes.data[0]
        });
      } else {
        // 新用户，获取微信信息
        this.getWxUserInfo(openid);
      }
      
    } catch (err) {
      console.error('获取用户信息失败', err);
    }
  },

  // 获取微信用户信息
  getWxUserInfo(openid) {
    wx.getUserProfile({
      desc: '用于完善会员资料',
      success: async (res) => {
        const { userInfo } = res;
        
        // 保存到数据库
        const db = wx.cloud.database();
        await db.collection('users').add({
          data: {
            nickname: userInfo.nickName,
            avatar: userInfo.avatarUrl,
            gender: userInfo.gender,
            createTime: new Date()
            // _openid 自动添加
          }
        });
        
        this.setData({ userInfo });
      },
      fail: (err) => {
        console.log('用户拒绝授权', err);
      }
    });
  }
});
```

### 2. 云函数获取用户身份

```javascript
// 云函数中使用用户身份
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  const openid = wxContext.OPENID;
  
  // 查询用户数据
  const db = cloud.database();
  const userRes = await db.collection('users')
    .where({
      _openid: openid
    })
    .get();
  
  return {
    user: userRes.data[0],
    openid: openid
  };
};
```

## 用户信息类型

### openid
- **作用**：用户在小程序中的唯一标识
- **特点**：每个小程序的 openid 不同
- **获取**：通过云函数获取
- **用途**：关联用户数据

### unionid
- **作用**：用户在同一主体下的所有小程序/公众号的唯一标识
- **特点**：同一主体下所有应用相同
- **前提**：需要绑定开放平台账号
- **用途**：跨应用用户识别

### appid
- **作用**：小程序的唯一标识
- **特点**：每个小程序唯一
- **用途**：环境识别

## 常见问题

### 1. 为什么无法在前端获取 openid？

**原因**：出于安全考虑，微信不允许前端直接获取 openid。

**解决方案**：必须通过云函数获取，云函数中有完整的微信上下文信息。

### 2. 是否需要创建登录页面？

**答案**：不需要！微信小程序云开发天然免登录，用户打开小程序即可使用。

**注意**：不要创建用户名密码登录页面，这违反微信小程序的登录机制。

### 3. 如何区分不同用户？

**答案**：通过 openid 区分，每个用户有唯一的 openid。

**示例**：
```javascript
// 保存用户数据
await db.collection('posts').add({
  data: {
    content: '用户发布的内容',
    createTime: new Date()
    // _openid 自动添加，CloudBase 会根据 openid 区分用户
  }
});

// 查询当前用户的发布
await db.collection('posts')
  .where({
    // 自动过滤当前用户的数据
  })
  .get();
```

### 4. 如何实现用户授权？

**答案**：使用 wx.getUserProfile 获取用户头像昵称等非敏感信息。

**示例**：
```javascript
wx.getUserProfile({
  desc: '用于完善会员资料',
  success: (res) => {
    const { userInfo } = res;
    console.log(userInfo.nickName, userInfo.avatarUrl);
  }
});
```

### 5. 如何实现手机号登录？

**答案**：使用 button 的 open-type="getPhoneNumber"。

**示例**：
```html
<button open-type="getPhoneNumber" bindgetphonenumber="getPhoneNumber">
  获取手机号
</button>
```

```javascript
getPhoneNumber(e) {
  // e.detail.encryptedData
  // e.detail.iv
  // 需要在云函数中解密
  wx.cloud.callFunction({
    name: 'getPhoneNumber',
    data: {
      encryptedData: e.detail.encryptedData,
      iv: e.detail.iv
    }
  });
}
```

## 安全建议

1. **不在前端存储敏感信息**
   - 不要在前端存储 openid
   - 不要在前端存储手机号
   - 敏感操作在云函数中完成

2. **使用数据库权限**
   - 严格配置集合读写权限
   - 使用 `_openid` 字段自动过滤
   - 避免公开敏感数据

3. **数据加密**
   - 敏感数据在传输和存储时加密
   - 使用 HTTPS 通信
   - 定期更新加密密钥

## CloudBase 身份认证控制台

- **概览**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/identity
- **用户管理**: 查看已登录用户
- **权限配置**: 配置访问权限

## 与传统登录的对比

| 特性 | 传统 Web 登录 | 微信小程序云开发 |
|-----|-------------|----------------|
| 登录页面 | 需要 | 不需要 |
| 用户名密码 | 需要 | 不需要 |
| 用户标识 | 用户名/邮箱 | openid |
| 会话管理 | 需要 Token | 自动管理 |
| 用户体验 | 需要输入 | 自动登录 |

## 总结

微信小程序云开发的身份认证机制简单高效：

1. **无需登录页面**：用户打开小程序即自动登录
2. **自动身份识别**：通过 openid 识别用户
3. **数据自动关联**：通过 `_openid` 字段关联用户数据
4. **安全可靠**：微信提供安全认证机制

**重要提示**：
- ✅ 使用云函数获取 openid
- ✅ 通过 `_openid` 关联用户数据
- ✅ 配置适当的数据库权限
- ❌ 不要创建用户名密码登录
- ❌ 不要在前端直接获取 openid
