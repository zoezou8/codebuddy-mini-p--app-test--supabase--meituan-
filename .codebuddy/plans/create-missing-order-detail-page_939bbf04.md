---
name: create-missing-order-detail-page
overview: 补充缺失的订单详情页（pages/order/order-detail/），包括 .js, .wxml, .wxss, .json 四个文件，完成订单详情展示和订单操作功能。
design:
  styleKeywords:
    - 简洁
    - 卡片式布局
    - 原生微信风格
    - 清晰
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
      - "#07C160"
      - "#FA9D3B"
    background:
      - "#F7F7F7"
      - "#FFFFFF"
    text:
      - "#333333"
      - "#666666"
      - "#999999"
    functional:
      - "#FA5151"
      - "#10AEFF"
todos:
  - id: explore-codebase
    content: 使用 [subagent:code-explorer] 分析项目结构，定位 API 封装、公共组件和样式文件
    status: completed
  - id: create-js
    content: 创建 order-detail.js，实现页面逻辑、数据获取和事件处理
    status: completed
    dependencies:
      - explore-codebase
  - id: create-wxml
    content: 创建 order-detail.wxml，搭建页面结构和数据绑定
    status: completed
    dependencies:
      - explore-codebase
  - id: create-wxss
    content: 创建 order-detail.wxss，编写页面样式和布局
    status: completed
    dependencies:
      - explore-codebase
  - id: create-json
    content: 创建 order-detail.json，配置页面导航栏和引用组件
    status: completed
  - id: app-config
    content: 在 app.json 中注册 order-detail 页面路由
    status: completed
    dependencies:
      - create-json
  - id: deploy
    content: 使用 [integration:tcb] 上传并预览小程序
    status: completed
    dependencies:
      - create-js
      - create-wxml
      - create-wxss
      - create-json
      - app-config
---

## Product Overview

补充缺失的微信小程序订单详情页面，实现完整的订单状态展示、商品信息查看及订单操作功能，确保项目在微信开发者工具中可完整运行。

## Core Features

- 订单基础信息展示（订单号、状态、时间、金额）
- 订单商品列表展示（商品图、名称、规格、数量、价格）
- 物流信息展示（物流状态、物流单号、物流轨迹）
- 订单操作功能（取消订单、确认收货、联系客服、申请售后）
- 页面导航与返回功能

## Tech Stack

- 平台：微信小程序 (Miniprogram)
- 开发语言：JavaScript, WXML, WXSS, JSON
- 云服务：腾讯云云开发 (Tencent CloudBase)
- 数据源：Supabase (项目已集成)

## Tech Architecture

### 系统架构

基于现有微信小程序项目架构，复用已封装的 API 服务和组件。

- **架构模式**：MVVM (Model-View-ViewModel)
- **数据流向**：Page onLoad -> API 请求订单详情 -> 更新 Page Data -> 视图层渲染

### 模块划分

- **页面层**：order-detail 页面，负责视图渲染和用户交互
- **服务层**：复用现有的 api 服务模块，调用订单详情接口
- **组件层**：复用现有的商品卡片、状态标签等通用组件

### 数据流转

```mermaid
flowchart LR
    A[用户进入页面] --> B[onLoad 接收 orderId]
    B --> C[调用 API.fetchOrderDetail]
    C --> D{请求成功?}
    D -->|是| E[更新 Page Data]
    D -->|否| F[显示错误提示]
    E --> G[渲染订单详情]
    G --> H[用户点击操作]
    H --> I[执行相应 API 调用]
```

## 实现细节

### 核心目录结构

```
pages/order/order-detail/
├── order-detail.js    # 页面逻辑：数据获取、状态管理、事件处理
├── order-detail.wxml  # 页面结构：订单信息、商品列表、操作按钮
├── order-detail.wxss  # 页面样式：布局、间距、颜色、响应式
└── order-detail.json  # 页面配置：导航栏标题、组件引用
```

### 关键代码结构

**订单详情数据结构**：

```javascript
data: {
  orderInfo: null,       // 订单完整信息
  orderStatus: '',       // 订单状态文本
  productList: [],       // 商品列表
  logisticsInfo: null     // 物流信息
}
```

**核心生命周期函数**：

```javascript
onLoad(options) {
  const { orderId } = options;
  this.fetchOrderDetail(orderId);
}

async fetchOrderDetail(orderId) {
  const res = await api.getOrderDetail(orderId);
  this.setData({ orderInfo: res.data });
}
```

**关键交互方法**：

```javascript
// 取消订单
handleCancelOrder() { }
// 确认收货
handleConfirmReceipt() { }
// 联系客服
handleContactService() { }
// 复制订单号
handleCopyOrderNo() { }
```

## 设计风格

采用微信小程序原生设计风格，简洁、清晰、高效。界面以卡片式布局为主，通过阴影和间距区分内容区块。状态信息采用醒目的颜色标识（如绿色表示已完成，橙色表示待付款）。

## 页面内容规划

**顶部状态区**：展示订单状态图标和状态文案（如“待发货”），背景色与状态对应。
**订单信息卡片**：展示订单号、下单时间、支付方式等基础信息，支持复制订单号。
**地址信息卡片**：展示收货人、联系电话、收货地址。
**商品列表卡片**：展示商品缩略图、名称、规格、数量、单价，底部合计金额。
**物流信息卡片**：展示物流公司、物流单号及最新物流轨迹。
**底部操作栏**：固定在底部，根据订单状态展示相应操作按钮（取消订单、确认收货、联系客服等）。

## Agent Extensions

### SubAgent

- **code-explorer**
- Purpose: 探索现有代码结构，查找可复用的 API 封装、公共组件和样式变量
- Expected outcome: 确定订单详情接口定义、获取组件引用路径、统一设计规范

### Integration

- **tcb**
- Purpose: 部署更新后的小程序代码到云开发环境
- Expected outcome: 订单详情页成功上传并可通过预览/真机调试查看