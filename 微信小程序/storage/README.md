# 云存储配置说明

本目录包含 CloudBase 云存储的配置和使用说明。

## 云存储功能

CloudBase 云存储提供高性能、高可靠、高安全的对象存储服务，支持：
- 文件上传下载
- CDN 加速
- 图片处理
- 视频处理
- 权限控制

## 权限配置

### 控制台配置

1. 打开 CloudBase 控制台云存储页面：
   https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/storage

2. 点击"权限配置"

3. 配置规则：

#### 所有用户可读写（开发环境）
```json
{
  "read": true,
  "write": true
}
```

#### 仅创建者可读写（生产环境）
```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

#### 按路径控制
```json
{
  "read": "path.starts('public/')",
  "write": "path.starts('uploads/') && doc._openid == auth.openid"
}
```

### 权限规则说明

| 规则 | 说明 |
|-----|------|
| `true` | 所有用户可访问 |
| `false` | 所有用户不可访问 |
| `auth.openid == null` | 未登录用户 |
| `auth.openid != null` | 已登录用户 |
| `doc._openid == auth.openid` | 仅创建者 |
| `path.starts('public/')` | 路径匹配 |

## 存储桶配置

### 推荐目录结构

```
cloudstorage/
├── public/              # 公开文件（头像、分享图片等）
├── uploads/             # 用户上传文件
│   └── {openid}/       # 按用户分类
├── temp/               # 临时文件
├── images/             # 图片资源
└── documents/          # 文档资源
```

### 实际项目结构

在小程序中，我们使用以下目录结构：
- `uploads/` - 用户上传的图片
- 可以按 openid 分隔：`uploads/{openid}/{timestamp}.jpg`

## 文件操作

### 1. 上传文件

```javascript
// 选择图片
wx.chooseImage({
  count: 1,
  success: (res) => {
    const filePath = res.tempFilePaths[0];
    const cloudPath = `uploads/${Date.now()}.jpg`;
    
    // 上传到云存储
    wx.cloud.uploadFile({
      cloudPath: cloudPath,
      filePath: filePath,
      success: (res) => {
        console.log('上传成功', res.fileID);
      }
    });
  }
});
```

### 2. 下载文件

```javascript
wx.cloud.downloadFile({
  fileID: 'cloud://xxx.xxx.xxx/xxx.jpg',
  success: (res) => {
    console.log('下载成功', res.tempFilePath);
  }
});
```

### 3. 删除文件

```javascript
wx.cloud.deleteFile({
  fileList: [
    'cloud://xxx.xxx.xxx/xxx.jpg'
  ],
  success: (res) => {
    console.log('删除成功', res.fileList);
  }
});
```

### 4. 获取临时链接

```javascript
wx.cloud.getTempFileURL({
  fileList: [
    'cloud://xxx.xxx.xxx/xxx.jpg'
  ],
  success: (res) => {
    console.log('临时链接', res.fileList[0].tempFileURL);
  }
});
```

### 5. 替换文件

```javascript
wx.cloud.uploadFile({
  cloudPath: 'uploads/existing.jpg',  // 已存在的路径
  filePath: tempFilePath,
  success: (res) => {
    console.log('替换成功', res.fileID);
  }
});
```

## CDN 配置

CloudBase 云存储自动开启 CDN 加速，无需额外配置。

### 自定义域名（可选）

1. 在控制台云存储页面，点击"域名管理"
2. 点击"添加域名"
3. 配置域名和证书
4. 等待 DNS 生效

## 图片处理

### 基础处理

```javascript
// 缩略图
const thumbUrl = `${fileID}?imageMogr2/thumbnail/200x200`;

// 裁剪
const cropUrl = `${fileID}?imageMogr2/crop/200x200`;

// 旋转
const rotateUrl = `${fileID}?imageMogr2/rotate/90`;

// 格式转换
const formatUrl = `${fileID}?imageMogr2/format/png`;
```

### 高级处理

```javascript
// 组合处理
const processedUrl = `${fileID}?imageMogr2/thumbnail/200x200/quality/80/format/webp`;

// 水印
const watermarkUrl = `${fileID}?watermark/2/text/5b6u5L+h5YWs5Y+4/font/5a6L5L2T/fontsize/500/fill/IzAwMDAwMA==/dissolve/50/gravity/SouthEast/dx/20/dy/20`;
```

## 文件管理

### 获取文件列表

CloudBase 目前不提供直接的文件列表 API，建议：

1. 在数据库中维护文件记录
2. 通过数据库查询获取文件列表

```javascript
// 获取用户上传的文件
const db = wx.cloud.database();
const res = await db.collection('files')
  .where({
    _openid: '{openid}',
    type: 'image'
  })
  .orderBy('uploadTime', 'desc')
  .get();

const fileList = res.data.map(item => item.fileID);
```

## 使用示例

### 完整的上传流程

```javascript
// 1. 选择文件
wx.chooseImage({
  count: 1,
  sizeType: ['compressed'],
  sourceType: ['album', 'camera'],
  success: async (res) => {
    const filePath = res.tempFilePaths[0];
    
    try {
      // 2. 上传到云存储
      const uploadRes = await wx.cloud.uploadFile({
        cloudPath: `uploads/${Date.now()}.jpg`,
        filePath: filePath
      });
      
      const fileID = uploadRes.fileID;
      
      // 3. 获取临时链接
      const urlRes = await wx.cloud.getTempFileURL({
        fileList: [fileID]
      });
      const tempURL = urlRes.fileList[0].tempFileURL;
      
      // 4. 保存到数据库
      await db.collection('files').add({
        data: {
          fileID: fileID,
          tempURL: tempURL,
          type: 'image',
          uploadTime: new Date(),
          size: fileInfo.size
        }
      });
      
      wx.showToast({
        title: '上传成功',
        icon: 'success'
      });
      
    } catch (err) {
      console.error('上传失败', err);
      wx.showToast({
        title: '上传失败',
        icon: 'none'
      });
    }
  }
});
```

## 最佳实践

1. **文件命名**
   - 使用时间戳避免重复
   - 按用户或类型分类
   - 使用清晰的扩展名

2. **权限控制**
   - 开发环境可以使用公开权限
   - 生产环境使用严格的权限控制
   - 敏感文件使用更高的权限

3. **文件大小限制**
   - 单文件最大 5GB
   - 建议前端限制图片大小（如 < 10MB）
   - 使用图片压缩功能

4. **缓存策略**
   - 临时链接有效期 2 小时
   - 对于长期使用的文件，定期刷新链接
   - 使用自定义域名可以永久访问

5. **CDN 使用**
   - 自动开启 CDN，无需配置
   - 合理使用图片处理功能减少带宽
   - 支持断点续传

## 注意事项

1. **临时链接有效期**
   - getTempFileURL 返回的链接有效期为 2 小时
   - 需要长期访问的文件需定期刷新

2. **文件删除**
   - 删除文件后，已获取的临时链接将失效
   - 删除操作不可恢复，请谨慎操作

3. **费用说明**
   - 云存储按使用量计费
   - 包括存储空间、下载流量、请求次数等
   - 免费额度：5GB 存储空间 + 5GB 月下载流量

4. **安全建议**
   - 生产环境使用严格权限控制
   - 定期清理临时文件
   - 对敏感文件加密存储

## 云存储控制台

- **存储概览**: https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/storage
- **文件管理**: 查看和管理上传的文件
- **权限配置**: 配置读写权限
- **域名管理**: 配置自定义域名

## 常见问题

### 1. 上传失败

**原因**：
- 文件过大
- 权限不足
- 网络问题

**解决方案**：
- 压缩文件大小
- 检查权限配置
- 检查网络连接

### 2. 无法下载文件

**原因**：
- 临时链接已过期
- 文件已被删除
- 权限不足

**解决方案**：
- 重新获取临时链接
- 检查文件是否存在
- 检查用户权限

### 3. CDN 不生效

**原因**：
- CDN 缓存未刷新
- 域名配置错误

**解决方案**：
- 等待缓存过期（约 5-10 分钟）
- 检查域名配置
