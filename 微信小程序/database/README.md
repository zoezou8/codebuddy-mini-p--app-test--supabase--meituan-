# 数据库集合配置说明

本目录包含 CloudBase NoSQL 数据库的集合定义和索引配置。

## 集合列表

### 1. test 集合
- **用途**: 测试数据存储
- **权限**: 公开读写（测试用）
- **索引**:
  - `create_time_index`: 按创建时间降序
  - `openid_index`: 按用户 openid 索引

### 2. users 集合
- **用途**: 用户信息存储
- **权限**: 仅创建者可读写
- **索引**:
  - `openid_index`: 唯一索引，按 openid

### 3. files 集合
- **用途**: 文件记录存储
- **权限**: 仅创建者可读写
- **索引**:
  - `upload_time_index`: 按上传时间降序
  - `openid_index`: 按用户 openid 索引

## 创建集合步骤

### 方法一：通过控制台手动创建

1. 打开 CloudBase 控制台数据库页面：
   https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/db/doc

2. 点击"添加集合"

3. 输入集合名称（如 `test`）

4. 配置权限规则（可选）

5. 创建成功后，添加索引

### 方法二：通过 CloudBase CLI 创建

```bash
# 安装 CloudBase CLI
npm install -g @cloudbase/cli

# 登录 CloudBase
cloudbase login

# 创建集合
cloudbase functions:deploy database/collections.json
```

## 权限规则说明

### 所有用户可读写（适合测试）
```json
{
  "read": true,
  "write": true
}
```

### 仅创建者可读写（适合生产环境）
```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

### 管理员可读写，其他用户只读
```json
{
  "read": true,
  "write": "doc._openid == '管理员openid'"
}
```

## 索引创建

### 控制台创建

1. 进入集合详情页
2. 点击"索引管理"
3. 点击"添加索引"
4. 配置索引名称和字段
5. 保存

### 字段说明

- **name**: 字段名称
- **order**: 排序方式（asc/desc）
- **unique**: 是否唯一索引（可选）

## 数据库操作示例

```javascript
// 获取数据库实例
const db = wx.cloud.database();

// 添加数据
await db.collection('test').add({
  data: {
    content: '测试数据',
    createTime: new Date()
  }
});

// 查询数据
await db.collection('test')
  .where({
    _openid: '{openid}'
  })
  .orderBy('createTime', 'desc')
  .get();

// 更新数据
await db.collection('test').doc('id').update({
  data: {
    content: '更新后的内容'
  }
});

// 删除数据
await db.collection('test').doc('id').remove();
```

## 注意事项

1. **集合命名规范**:
   - 只能包含字母、数字、下划线
   - 必须以字母开头
   - 长度不超过 32 个字符

2. **权限配置**:
   - 开发环境可以使用公开读写
   - 生产环境必须使用严格的权限控制
   - 使用 `_openid` 字段自动关联用户身份

3. **索引优化**:
   - 为常用查询字段创建索引
   - 避免过多索引影响写入性能
   - 组合索引注意字段顺序

4. **数据大小限制**:
   - 单条文档最大 16MB
   - 单个集合最多 1000 万条记录
