---
name: git-repo-init
overview: 初始化Git仓库并配置远程仓库同步，实现多台电脑代码合并
todos:
  - id: init-git
    content: 初始化Git仓库并配置用户信息
    status: completed
  - id: create-gitignore
    content: 创建.gitignore文件配置忽略规则
    status: completed
  - id: create-gitattributes
    content: 创建.gitattributes配置文件
    status: completed
  - id: initial-commit
    content: 完成首次提交
    status: completed
    dependencies:
      - init-git
      - create-gitignore
      - create-gitattributes
  - id: remote-setup
    content: 配置远程仓库连接并推送代码
    status: completed
    dependencies:
      - initial-commit
  - id: collab-guide
    content: 创建多电脑协作操作指南文档
    status: completed
    dependencies:
      - remote-setup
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
