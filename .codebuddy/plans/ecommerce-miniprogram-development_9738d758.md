---
name: ecommerce-miniprogram-development
overview: 在现有 CloudBase 微信小程序基础上，开发电商功能模块，包括商品列表、购物车、订单管理和支付功能。使用 CloudBase 数据库、云存储、云函数等能力实现完整的电商业务流程。
design:
  architecture:
    component: tdesign
  styleKeywords:
    - 简洁
    - 现代
    - 电商风格
  fontSystem:
    fontFamily: PingFang SC
    heading:
      size: 36rpx
      weight: 600
    subheading:
      size: 28rpx
      weight: 500
    body:
      size: 28rpx
      weight: 400
  colorSystem:
    primary:
      - "#E53935"
      - "#FF5252"
    background:
      - "#F5F5F5"
      - "#FFFFFF"
    text:
      - "#333333"
      - "#999999"
    functional:
      - "#4CAF50"
      - "#FFC107"
todos:
  - id: design-database
    content: 设计并创建商品、订单、购物车数据库集合结构
    status: completed
  - id: develop-goods-module
    content: 使用 [integration:tcb] 开发商品列表云函数和小程序页面
    status: completed
    dependencies:
      - design-database
  - id: develop-cart-module
    content: 实现购物车云函数和前端交互逻辑
    status: completed
    dependencies:
      - design-database
  - id: develop-order-module
    content: 开发订单创建、查询和状态管理功能
    status: completed
    dependencies:
      - develop-cart-module
  - id: integrate-payment
    content: 集成微信支付接口完成支付流程
    status: completed
    dependencies:
      - develop-order-module
---

## Product Overview

基于现有 CloudBase 微信小程序开发的电商功能模块，支持用户购买日常用品，实现从商品浏览到支付下单的完整业务闭环。

## Core Features

- 商品列表：支持分类浏览、搜索和多维度展示商品信息
- 购物车：支持商品添加、数量调整、删除和结算
- 订单管理：支持订单创建、状态查询和历史订单查看
- 支付功能：集成微信支付完成订单支付流程

## Tech Stack

- 前端框架：微信小程序原生框架
- 后端服务：腾讯云 CloudBase（云数据库、云函数、云存储）
- 支付能力：微信支付

## Tech Architecture

### 系统架构

采用分层架构模式：视图层（小程序页面）、业务逻辑层（云函数）、数据层（CloudBase 数据库和存储）。

```mermaid
graph TD
    A[用户] -->|操作| B[小程序前端]
    B -->|调用| C[云函数 API]
    C -->|读写| D[云数据库]
    C -->|上传/下载| E[云存储]
    C -->|发起支付| F[微信支付]
    F -->|支付结果| C
    C -->|返回数据| B
```

### 模块划分

- **商品模块**：负责商品数据的增删改查和分类管理
- **购物车模块**：处理购物车状态管理和同步逻辑
- **订单模块**：管理订单生命周期和状态流转
- **支付模块**：对接微信支付接口处理支付流程

### 数据流

用户浏览商品 → 添加至购物车 → 提交订单生成订单记录 → 调用支付接口 → 支付成功更新订单状态

## 实现细节

### 核心目录结构

```
project-root/
├── pages/
│   ├── goods/          # 商品列表页
│   ├── cart/           # 购物车页
│   ├── order/          # 订单列表页
│   └── checkout/       # 结算页
├── cloudfunctions/
│   ├── goods/          # 商品相关云函数
│   ├── cart/           # 购物车相关云函数
│   ├── order/          # 订单相关云函数
│   └── payment/        # 支付相关云函数
└── utils/
    └── request.js      # 云函数请求封装
```

### 关键代码结构

**商品数据结构**：包含商品ID、名称、价格、库存、图片URL等核心字段。
**订单数据结构**：包含订单ID、商品列表、总金额、支付状态、创建时间等。
**云函数接口**：统一使用云调用方式处理业务逻辑，确保数据一致性。

## 设计风格

采用 TDesign 小程序组件库构建现代电商界面，风格简洁明快，强调商品展示和操作便捷性。

## Agent Extensions

### Integration

- **tcb**
- Purpose: 使用 CloudBase 数据库存储商品、订单和购物车数据，部署云函数处理业务逻辑
- Expected outcome: 完成数据库集合创建、云函数部署和存储配置