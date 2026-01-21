# 数据库设计文档

## 集合结构

### 1. goods (商品集合)

商品基础信息表

```json
{
  "_id": "商品ID",
  "name": "商品名称",
  "description": "商品描述",
  "price": 100.00,
  "originalPrice": 120.00,
  "stock": 100,
  "sales": 50,
  "category": "category_id",
  "images": ["cloud://xxx/image1.jpg", "cloud://xxx/image2.jpg"],
  "specs": [
    {"name": "规格名称", "value": "规格值", "price": 0}
  ],
  "tags": ["标签1", "标签2"],
  "status": 1,
  "createTime": "2024-01-01T00:00:00.000Z",
  "updateTime": "2024-01-01T00:00:00.000Z",
  "_openid": "创建者openid"
}
```

**字段说明**：
- `_id`: 商品唯一标识
- `name`: 商品名称（必填）
- `description`: 商品详细描述
- `price`: 商品价格（单位：元）
- `originalPrice`: 原价（用于显示折扣）
- `stock`: 库存数量
- `sales`: 销量
- `category`: 商品分类ID（关联 categories 集合）
- `images`: 商品图片数组（云存储ID）
- `specs`: 商品规格列表（如颜色、尺寸等）
- `tags`: 商品标签（数组）
- `status`: 商品状态（1:上架，0:下架）
- `createTime`: 创建时间
- `updateTime`: 更新时间
- `_openid`: 创建者 openid

---

### 2. categories (商品分类集合)

商品分类表

```json
{
  "_id": "分类ID",
  "name": "分类名称",
  "icon": "cloud://xxx/category_icon.jpg",
  "sort": 1,
  "parentId": "parent_category_id",
  "createTime": "2024-01-01T00:00:00.000Z"
}
```

**字段说明**：
- `_id`: 分类唯一标识
- `name`: 分类名称
- `icon`: 分类图标（云存储ID）
- `sort`: 排序号（数字越小越靠前）
- `parentId`: 父分类ID（用于多级分类）
- `createTime`: 创建时间

---

### 3. cart (购物车集合)

用户购物车表

```json
{
  "_id": "购物车项ID",
  "goodsId": "商品ID",
  "goodsName": "商品名称",
  "goodsImage": "cloud://xxx/image.jpg",
  "specs": "选中的规格",
  "price": 100.00,
  "quantity": 2,
  "stock": 100,
  "createTime": "2024-01-01T00:00:00.000Z",
  "updateTime": "2024-01-01T00:00:00.000Z",
  "_openid": "用户openid"
}
```

**字段说明**：
- `_id`: 购物车项唯一标识
- `goodsId`: 商品ID（关联 goods 集合）
- `goodsName`: 商品名称（冗余字段，便于展示）
- `goodsImage`: 商品图片（冗余字段）
- `specs`: 选中的规格
- `price`: 商品单价
- `quantity`: 商品数量
- `stock`: 当前库存（检查是否可买）
- `createTime`: 添加到购物车时间
- `updateTime`: 更新时间
- `_openid`: 用户 openid（区分不同用户）

---

### 4. orders (订单集合)

订单主表

```json
{
  "_id": "订单ID",
  "orderNo": "202401011234567890",
  "totalAmount": 200.00,
  "payAmount": 180.00,
  "discountAmount": 20.00,
  "status": 0,
  "paymentMethod": "wechat",
  "transactionId": "微信支付交易号",
  "receiverName": "收货人姓名",
  "receiverPhone": "收货人电话",
  "receiverAddress": "收货地址",
  "remark": "订单备注",
  "items": [
    {
      "goodsId": "商品ID",
      "goodsName": "商品名称",
      "goodsImage": "cloud://xxx/image.jpg",
      "specs": "规格",
      "price": 100.00,
      "quantity": 2,
      "amount": 200.00
    }
  ],
  "createTime": "2024-01-01T00:00:00.000Z",
  "payTime": "2024-01-01T00:05:00.000Z",
  "updateTime": "2024-01-01T00:00:00.000Z",
  "_openid": "用户openid"
}
```

**字段说明**：
- `_id`: 订单唯一标识
- `orderNo`: 订单号（格式：YYYYMMDD + 时间戳）
- `totalAmount`: 订单总金额（未优惠）
- `payAmount`: 实付金额
- `discountAmount`: 优惠金额
- `status`: 订单状态
  - 0: 待付款
  - 1: 已付款
  - 2: 已发货
  - 3: 已完成
  - 4: 已退款
  - 5: 已取消
- `paymentMethod`: 支付方式（wechat:微信支付）
- `transactionId`: 微信支付交易号
- `receiverName`: 收货人姓名
- `receiverPhone`: 收货人电话
- `receiverAddress`: 收货地址
- `remark`: 订单备注
- `items`: 订单商品列表（数组）
  - `goodsId`: 商品ID
  - `goodsName`: 商品名称
  - `goodsImage`: 商品图片
  - `specs`: 规格
  - `price`: 商品单价
  - `quantity`: 商品数量
  - `amount`: 商品小计
- `createTime`: 订单创建时间
- `payTime`: 支付时间
- `updateTime`: 更新时间
- `_openid`: 用户 openid

---

### 5. order_logs (订单日志集合)

订单状态变更日志

```json
{
  "_id": "日志ID",
  "orderId": "订单ID",
  "status": 1,
  "statusText": "已付款",
  "remark": "支付成功",
  "createTime": "2024-01-01T00:05:00.000Z",
  "_openid": "用户openid"
}
```

**字段说明**：
- `_id`: 日志唯一标识
- `orderId`: 订单ID（关联 orders 集合）
- `status`: 订单状态
- `statusText`: 状态描述
- `remark`: 备注信息
- `createTime`: 创建时间
- `_openid`: 用户 openid

---

## 索引设计

### goods 集合

```json
{
  "indexes": [
    {
      "name": "category_index",
      "MgoIndexKeys": [
        {
          "Name": "category",
          "Direction": "1"
        }
      ]
    },
    {
      "name": "status_index",
      "MgoIndexKeys": [
        {
          "Name": "status",
          "Direction": "1"
        }
      ]
    },
    {
      "name": "create_time_index",
      "MgoIndexKeys": [
        {
          "Name": "createTime",
          "Direction": "-1"
        }
      ]
    }
  ]
}
```

### cart 集合

```json
{
  "indexes": [
    {
      "name": "openid_index",
      "MgoIndexKeys": [
        {
          "Name": "_openid",
          "Direction": "1"
        }
      ]
    }
  ]
}
```

### orders 集合

```json
{
  "indexes": [
    {
      "name": "openid_index",
      "MgoIndexKeys": [
        {
          "Name": "_openid",
          "Direction": "1"
        }
      ]
    },
    {
      "name": "order_no_index",
      "MgoIndexKeys": [
        {
          "Name": "orderNo",
          "Direction": "1"
        },
        {
          "MgoIsUnique": true
        }
      ]
    },
    {
      "name": "status_index",
      "MgoIndexKeys": [
        {
          "Name": "status",
          "Direction": "1"
        }
      ]
    },
    {
      "name": "create_time_index",
      "MgoIndexKeys": [
        {
          "Name": "createTime",
          "Direction": "-1"
        }
      ]
    }
  ]
}
```

## 权限配置

### goods 集合

```json
{
  "read": true,
  "write": "doc._openid == auth.openid"
}
```

### cart 集合

```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

### orders 集合

```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

### order_logs 集合

```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

## 数据关系

```
goods (商品)
  ↓ 1:N
cart (购物车)
  ↓ 1:1
orders (订单)
  ↓ 1:N
order_items (订单商品)
```

## 创建集合步骤

1. 打开 CloudBase 控制台：https://tcb.cloud.tencent.com/dev?envId=cloud1-1gcs61tp64834ac3#/db/doc
2. 点击"添加集合"
3. 按照上述结构创建集合：
   - goods
   - categories
   - cart
   - orders
   - order_logs
4. 配置索引
5. 配置权限规则
