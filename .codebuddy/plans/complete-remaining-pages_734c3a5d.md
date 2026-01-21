---
name: complete-remaining-pages
overview: 完成剩余的电商核心页面：结算模块（checkout）和用户中心（user），实现完整的购物流程闭环和用户功能管理。
design:
  styleKeywords:
    - 美团风格
    - 黄橙主色调
    - 卡片式布局
    - 清晰层级
    - 圆角设计
  fontSystem:
    fontFamily: PingFang SC
    heading:
      size: 18px
      weight: 600
    subheading:
      size: 16px
      weight: 500
    body:
      size: 14px
      weight: 400
  colorSystem:
    primary:
      - "#FFC300"
      - "#FF9F00"
      - "#FF6B00"
    background:
      - "#F4F4F4"
      - "#FFFFFF"
    text:
      - "#333333"
      - "#666666"
      - "#999999"
    functional:
      - "#FF4D4F"
      - "#52C41A"
      - "#1890FF"
todos:
  - id: setup-database
    content: 使用 [integration:tcb] 创建订单和地址数据库集合
    status: completed
  - id: dev-cloud-functions
    content: 使用 [integration:tcb] 开发并部署订单创建与地址管理云函数
    status: completed
    dependencies:
      - setup-database
  - id: create-checkout-page
    content: 实现结算页面UI、地址选择与费用计算逻辑
    status: completed
    dependencies:
      - dev-cloud-functions
  - id: create-user-center-page
    content: 实现用户中心页面、订单列表与常用功能入口
    status: completed
  - id: integrate-order-flow
    content: 打通购物车至结算的完整下单流程
    status: completed
    dependencies:
      - create-checkout-page
---

## Product Overview

完成电商小程序的结算模块和用户中心页面，与已有的商品模块和购物车模块（美团风格）打通，形成完整的线上购物闭环。集成CloudBase后端服务，实现数据持久化和用户认证。

## Core Features

- **结算模块**：确认订单信息、选择收货地址、选择支付方式、优惠券应用、订单金额计算、提交订单
- **用户中心**：用户信息展示、订单列表查看（全部/待付款/待发货/待收货/已完成）、地址管理、设置选项
- **美团风格UI**：保持黄橙色调、卡片式布局、清晰的视觉层级和圆角设计

## Tech Stack

- **前端框架**：微信小程序原生开发（WXML, WXSS, JavaScript/TypeScript）
- **后端服务**：腾讯云 CloudBase（数据库、云函数、存储、认证）
- **UI组件**：自定义组件库（复用美团风格设计）

## Tech Architecture

### 系统架构

采用小程序 + CloudBase 全栈云开发模式。

- **表现层**：小程序页面渲染与用户交互
- **逻辑层**：Page/Component 逻辑处理与状态管理
- **服务层**：CloudBase 云函数处理业务逻辑
- **数据层**：CloudBase 数据库存储用户、订单、商品数据

```mermaid
graph TD
    A[用户操作] --> B[小程序页面]
    B --> C[业务逻辑层]
    C --> D[CloudBase 云函数]
    D --> E[云数据库]
    D --> F[云存储]
    C --> G[本地缓存]
```

### 模块划分

- **结算模块**：地址选择器、支付方式选择、订单结算页、优惠券组件
- **用户中心模块**：用户信息卡片、订单状态列表、地址管理页、设置页
- **数据服务模块**：订单CRUD接口、地址管理接口、用户信息接口

### 数据流

用户提交订单 -> 校验库存与地址 -> 创建订单记录 -> 扣减库存 -> 跳转支付 -> 更新订单状态 -> 刷新用户中心

## 实现细节

### 核心目录结构

```
project-root/
├── pages/
│   ├── checkout/           # 新增：结算模块
│   │   ├── index.js
│   │   ├── index.json
│   │   ├── index.wxml
│   │   └── index.wxss
│   └── user/               # 新增：用户中心
│       ├── index.js
│       ├── index.json
│       ├── index.wxml
│       └── index.wxss
├── components/             # 新增组件
│   ├── address-selector/   # 地址选择器
│   ├── order-card/         # 订单卡片
│   └── coupon-tag/         # 优惠券标签
├── services/               # 云函数调用服务
│   ├── orderService.js     # 订单服务
│   └── addressService.js   # 地址服务
└── utils/
    └── cloudHelper.js      # CloudBase 封装
```

### 关键代码结构

**订单数据结构**：定义订单在数据库中的存储模型。

```javascript
{
  _id: String,
  userId: String,
  items: Array,             // 商品列表
  address: Object,          // 收货地址
  totalAmount: Number,      // 总金额
  status: Number,           // 订单状态
  paymentMethod: String,
  createdAt: Date
}
```

**地址数据结构**：定义用户收货地址模型。

```javascript
{
  _id: String,
  userId: String,
  receiverName: String,
  phone: String,
  province: String,
  city: String,
  district: String,
  detail: String,
  isDefault: Boolean
}
```

### 技术实施计划

1. **数据库设计**：创建 orders 和 addresses 集合，建立索引
2. **云函数开发**：创建订单创建、状态更新、地址增删改查接口
3. **页面开发**：实现结算页和用户中心页的UI与交互
4. **状态同步**：订单状态变更实时同步至用户中心

### 集成点

- **认证集成**：使用 CloudBase Auth 登录获取用户身份
- **数据库集成**：直接操作云数据库进行订单和地址读写
- **支付集成**：调用微信支付能力完成支付闭环

## 设计风格

延续美团外卖的视觉风格，采用明亮的黄橙主色调，配合清晰的卡片式布局。界面强调功能分区，信息层级分明，操作按钮显眼。

## 设计内容描述

### 结算模块页面规划

1. **收货地址区块**：顶部卡片展示当前选择地址，点击切换，包含图标和箭头指示
2. **商品清单区块**：列表展示结算商品，含缩略图、名称、规格、数量和单价
3. **费用明细区块**：清晰列出商品小计、配送费、包装费、优惠减免
4. **支付方式区块**：提供微信支付等选项，单选交互
5. **底部结算栏**：悬浮固定，左侧显示总价，右侧显示“提交订单”按钮

### 用户中心页面规划

1. **用户信息卡片**：头部展示头像、昵称、会员等级信息，采用渐变背景
2. **订单状态栏**：横向排列五个订单状态图标（待付款、待发货、待收货、评价、退款）
3. **常用功能区**：宫格布局展示地址管理、收藏、优惠券、客服等功能入口
4. **设置列表**：底部展示通用设置选项，使用列表样式

## 交互与动效

- 页面切换使用原生小程序转场动画
- 按钮点击添加轻微缩放反馈
- 列表项点击添加背景色变化

## Agent Extensions

### Integration

- **tcb**
- Purpose: 使用CloudBase数据库存储订单和地址数据，部署订单处理云函数
- Expected outcome: 完成数据库集合创建及云函数部署，实现数据持久化与业务逻辑处理