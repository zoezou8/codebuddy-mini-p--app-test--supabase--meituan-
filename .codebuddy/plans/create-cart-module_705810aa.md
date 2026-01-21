---
name: create-cart-module
overview: 创建美团风格的购物车模块，包括购物车列表、数量调整、全选/单选、批量删除、实时价格计算、去结算等功能。
design:
  styleKeywords:
    - 美团风格
    - 高饱和度
    - 卡片式布局
    - 暖色调
    - 高效交互
  fontSystem:
    fontFamily: PingFang SC
    heading:
      size: 18px
      weight: 600
    subheading:
      size: 14px
      weight: 500
    body:
      size: 13px
      weight: 400
  colorSystem:
    primary:
      - "#FFC300"
      - "#FFD700"
    background:
      - "#FFFFFF"
      - "#F5F5F5"
    text:
      - "#333333"
      - "#999999"
    functional:
      - "#FF4D4F"
      - "#52C41A"
todos:
  - id: explore-codebase
    content: 使用 [subagent:code-explorer] 探索商品模块代码与样式规范
    status: completed
  - id: create-service
    content: 创建购物车服务 cartService.js，封装增删改查与计算逻辑
    status: completed
    dependencies:
      - explore-codebase
  - id: build-cart-item
    content: 开发 cart-item 组件，实现商品展示与数量/选择交互
    status: completed
    dependencies:
      - create-service
  - id: build-cart-bar
    content: 开发 cart-bar 组件，实现全选、价格显示与结算按钮
    status: completed
    dependencies:
      - create-service
  - id: integrate-page
    content: 整合 cart 页面，连接组件与服务，实现空状态渲染
    status: completed
    dependencies:
      - build-cart-item
      - build-cart-bar
  - id: optimize-interaction
    content: 添加长按删除、左滑删除等微交互动画效果
    status: completed
    dependencies:
      - integrate-page
  - id: connect-cloud
    content: 使用 [integration:tcb] 接入云数据库实现数据持久化
    status: completed
    dependencies:
      - integrate-page
---

## 产品概述

创建一个美团风格的购物车模块，实现从商品列表展示到结算的完整购物流程。

## 核心功能

- 购物车列表展示：展示已添加商品的缩略图、名称、规格、价格
- 数量调整：支持点击加减按钮修改商品购买数量，数量为1时减号置灰
- 选择功能：支持商品单选、全选/取消全选，选中状态视觉反馈
- 批量操作：一键删除已选商品，支持清空购物车
- 实时计算：自动计算选中商品总价、总数量，底部结算栏实时更新
- 去结算：跳转至结算页面，传递选中商品数据
- 空状态：购物车无商品时展示占位图和引导按钮

## 技术栈

- 前端框架：微信小程序原生开发
- 状态管理：小程序全局数据或Behavior复用
- UI组件：自定义组件开发

## 架构设计

### 系统架构

采用小程序分层架构，页面层负责交互与展示，逻辑层处理数据状态，数据层模拟本地存储API。

```mermaid
graph TD
    A[Cart Page] --> B[Cart Component]
    B --> C[Store Service]
    C --> D[Mock Storage]
    B <-->|State Sync| E[App GlobalData]
    F[Settle Page] -->|Fetch Data| C
```

### 模块划分

- **CartPage Module**: 购车主页面，整合列表与底部结算栏
- **CartItem Module**: 商品卡片组件，处理增删改选逻辑
- **CartBar Module**: 底部结算栏组件，显示价格与操作按钮
- **StoreService Module**: 购物车数据服务，封装计算逻辑与本地存储

### 数据流

用户操作（勾选/改数） -> Component Event -> StoreService Update -> AppData Set -> Page Re-render -> View Update

## 实现细节

### 核心目录结构

```
pages/cart/
├── cart.js              # 购物车页面逻辑
├── cart.json            # 页面配置
├── cart.wxml            # 页面结构
└── cart.wxss            # 页面样式
components/cart-item/
├── cart-item.js         # 商品卡片组件
├── cart-item.json
├── cart-item.wxml
└── cart-item.wxss
components/cart-bar/
├── cart-bar.js          # 底部结算栏组件
├── cart-bar.json
├── cart-bar.wxml
└── cart-bar.wxss
services/
└── cartService.js       # 购物车业务逻辑服务
```

### 关键代码结构

**CartData Structure**: 定义购物车内商品的统一数据结构。

```javascript
interface CartItem {
  id: string;           // 商品ID
  name: string;         // 商品名称
  price: number;        // 商品单价
  image: string;        // 商品图片
  count: number;        // 购买数量
  selected: boolean;    // 是否选中
  spec: string;         // 规格描述
}
```

**CartService Class**: 封装购物车核心计算与存储逻辑。

```javascript
class CartService {
  // 获取购物车列表
  getCartList(): Array<CartItem> {}
  
  // 更新商品数量
  updateItemCount(id: string, count: number): void {}
  
  // 切换选中状态
  toggleItemSelect(id: string): void {}
  
  // 切换全选状态
  toggleAllSelect(isSelect: boolean): void {}
  
  // 计算总价和总数
  calculateTotal(): { totalMoney: number, totalCount: number } {}
}
```

### 技术实施计划

1. **问题陈述**：实现美团风格的购物车交互与计算
2. **解决方案**：构建独立Service层管理状态，组件只负责渲染与事件传递
3. **关键技术**：小程序Component通信、事件总线或发布订阅、数据响应式
4. **实施步骤**：

- 搭建页面基础结构
- 开发cart-item组件实现增删改
- 开发cart-bar组件实现全选与结算
- 封装cartService统一计算逻辑
- 联调页面与组件数据流

5. **测试策略**：边界测试（数量为0/99）、空状态测试、价格计算精度测试

### 集成点

- **App.js**: 将购物车数据挂载到globalData实现跨页共享
- **Mock API**: 使用本地缓存模拟后端数据持久化
- **Settle Page**: 结算页通过globalData获取选中商品列表

## 设计风格

遵循美团APP的高饱和度暖色调设计，强调信息层级与操作便捷性。界面风格注重清晰与效率，使用大圆角卡片、鲜艳的黄色主色调（#FFC300）引导用户完成结算。

## 界面规划

1. **购物车主页**：

- **顶部导航区**：包含标题"购物车"与编辑按钮（用于批量删除）
- **商品列表区**：采用垂直滚动列表，每个商品项为圆角卡片，左侧圆形单选框，中部商品信息与数量控制器，右侧删除按钮
- **底部结算栏**：固定吸底，左侧全选复选框与商品文字，右侧合计金额与黄色去结算按钮

2. **空状态页**：购物车为空时显示，居中插画与"去逛逛"按钮

## 单页面块设计

- **顶部导航块**：高度44px，白色背景，底部细灰线分隔，标题居中黑色粗体
- **商品列表块**：背景#F5F5F5，内边距12px，卡片白底阴影，商品图80x80圆角，数量增减器灰色背景圆形按钮
- **底部结算栏块**：高度50px，白底上阴影，全选框左侧对齐，右侧红色价格（18px粗体）+ 黄色结算按钮（圆角8px，字色#333）

## Agent Extensions

### SubAgent

- **code-explorer**
- Purpose: 探索现有小程序目录结构，查找商品模块相关代码与样式规范
- Expected outcome: 定位商品列表组件代码路径，复用现有样式变量与组件结构

### Integration

- **tcb**
- Purpose: 使用云开发环境存储购物车数据，实现多端同步
- Expected outcome: 建立cart集合，实现数据读写与监听