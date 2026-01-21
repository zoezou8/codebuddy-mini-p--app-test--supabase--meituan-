---
name: create-meitai-style-pages
overview: 创建模仿美团小程序风格的商品模块页面（goods 和 goods-detail），包括商品列表、分类筛选、搜索功能、商品详情等，使用美团的视觉设计语言。
design:
  styleKeywords:
    - 美团风格
    - 黄色主题
    - 卡片式布局
    - 圆角设计
    - 清晰层级
  fontSystem:
    fontFamily: PingFang SC
    heading:
      size: 18px
      weight: 600
    subheading:
      size: 14px
      weight: 500
    body:
      size: 12px
      weight: 400
  colorSystem:
    primary:
      - "#FFD101"
      - "#FFC300"
      - "#FFB900"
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
todos:
  - id: explore-structure
    content: 使用 [subagent:code-explorer] 探索小程序项目结构和现有代码规范
    status: completed
  - id: create-goods-page
    content: 创建商品列表页 goods 的基础结构和样式文件
    status: completed
    dependencies:
      - explore-structure
  - id: create-category-nav
    content: 实现左侧分类导航组件和交互逻辑
    status: completed
    dependencies:
      - create-goods-page
  - id: create-goods-list
    content: 实现商品列表展示和搜索功能
    status: completed
    dependencies:
      - create-goods-page
  - id: create-detail-page
    content: 创建商品详情页 goods-detail 的基础结构
    status: completed
    dependencies:
      - create-goods-page
  - id: create-detail-components
    content: 实现轮播图、规格选择和底部操作栏
    status: completed
    dependencies:
      - create-detail-page
  - id: optimize-interaction
    content: 优化页面交互体验和美团风格细节
    status: completed
    dependencies:
      - create-goods-list
      - create-detail-components
---

## Product Overview

创建模仿美团小程序风格的商品模块页面，包含商品列表页和商品详情页，采用美团标志性的黄色主题色和卡片式布局，提供流畅的购物体验。

## Core Features

- 商品列表展示：支持分页加载、图片懒加载、价格显示
- 分类筛选：左侧分类导航，支持切换不同商品分类
- 搜索功能：顶部搜索栏，支持关键词搜索商品
- 商品详情：图文详情、规格选择、加入购物车、立即购买
- 视觉交互：仿美团的黄色主题、卡片阴影、圆角设计

## Tech Stack

- 小程序框架：原生微信小程序（基于目录名判断）
- UI 组件库：自定义组件或 Vant Weapp
- 状态管理：小程序原生 data/page params
- 网络请求：wx.request 或封装的 API 服务

## Tech Architecture

### 系统架构

- 采用分层架构：视图层（WXML/WXSS）、逻辑层（JS）、数据层（API Service）
- 页面路由：通过小程序路由系统进行页面跳转和数据传递

```mermaid
graph TD
    A[用户操作] --> B[商品列表页 goods]
    B -->|点击商品| C[商品详情页 goods-detail]
    B -->|分类切换| D[筛选数据]
    B -->|搜索| E[搜索接口]
    C -->|加入购物车| F[购物车状态]
```

### 模块划分

- **goods 模块**：商品列表页，包含分类导航、搜索栏、商品列表
- **goods-detail 模块**：商品详情页，包含轮播图、价格、规格、详情
- **api 模块**：封装商品相关的接口请求
- **components 模块**：可复用的商品卡片、分类导航组件

### 数据流

用户交互 → 触发事件处理函数 → 调用 API 接口 → 更新页面数据 → 视图自动渲染

## 实现细节

### 目录结构

```
pages/
├── goods/
│   ├── goods.js          # 商品列表逻辑
│   ├── goods.wxml        # 商品列表结构
│   ├── goods.wxss        # 商品列表样式
│   └── goods.json        # 页面配置
├── goods-detail/
│   ├── goods-detail.js   # 详情页逻辑
│   ├── goods-detail.wxml # 详情页结构
│   ├── goods-detail.wxss # 详情页样式
│   └── goods-detail.json # 页面配置
components/
├── goods-card/           # 商品卡片组件
└── category-nav/         # 分类导航组件
```

### 关键数据结构

```javascript
// 商品数据
interface GoodsItem {
  id: string;
  name: string;
  price: number;
  image: string;
  sales: number;
  categoryId: string;
}

// 分类数据
interface Category {
  id: string;
  name: string;
}
```

### 技术实现要点

1. **列表优化**：使用 onReachBottom 实现分页加载
2. **搜索防抖**：对搜索输入进行防抖处理
3. **图片懒加载**：使用 lazy-load 属性优化性能
4. **状态同步**：通过全局数据或 Storage 同步购物车状态

## 设计风格

严格模仿美团小程序的视觉设计语言，采用明亮的黄色作为主色调，配合白色卡片和灰色背景，营造清晰的购物氛围。使用圆角卡片、轻微阴影和充足的留白，确保信息层次分明。

## 页面设计

### 1. 商品列表页

- **顶部搜索栏**：白色背景，黄色搜索按钮，圆角输入框
- **分类导航**：左侧固定灰色背景列表，选中项为黄色背景+白色文字
- **商品列表**：右侧瀑布流布局，白色卡片包含商品图、名称、价格、销量
- **底部安全区**：适配不同机型

### 2. 商品详情页

- **轮播图区**：顶部大图展示，带指示器
- **信息区**：黄色价格标签、商品名称、配送信息
- **规格选择**：弹出层选择规格数量
- **底部操作栏**：黄色立即购买按钮，白色加入购物车

## Agent Extensions

### SubAgent

- **code-explorer**
- Purpose: 探索现有小程序项目结构，了解当前页面组织方式和代码规范
- Expected outcome: 明确项目目录结构、样式规范和组件复用策略