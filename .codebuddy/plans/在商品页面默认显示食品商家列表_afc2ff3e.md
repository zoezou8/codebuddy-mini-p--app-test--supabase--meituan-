---
name: 在商品页面默认显示食品商家列表
overview: 修改goods页面，使其在加载时自动显示【食品】分类的商家列表，而不是空白提示区。
design:
  architecture:
    component: tdesign
  styleKeywords:
    - 简洁现代
    - 卡片式布局
    - 清晰层次
    - 移动优先
  fontSystem:
    fontFamily: PingFang SC
    heading:
      size: 32px
      weight: 600
    subheading:
      size: 28px
      weight: 500
    body:
      size: 26px
      weight: 400
  colorSystem:
    primary:
      - "#FF6B00"
      - "#FF8533"
      - "#FF9E66"
    background:
      - "#F7F8FA"
      - "#FFFFFF"
    text:
      - "#1A1A1A"
      - "#666666"
    functional:
      - "#00A870"
      - "#E34D59"
      - "#FF6B00"
todos:
  - id: explore-code
    content: 使用[subagent:code-explorer]分析商品页面现有代码结构
    status: completed
  - id: add-default-category
    content: 修改页面初始化逻辑，设置默认分类为【食品】
    status: completed
    dependencies:
      - explore-code
  - id: implement-merchant-list
    content: 实现商家列表展示组件
    status: completed
    dependencies:
      - explore-code
  - id: integrate-data-api
    content: 集成商家数据请求接口
    status: completed
    dependencies:
      - implement-merchant-list
  - id: connect-ui-data
    content: 连接UI与数据，实现自动加载显示
    status: completed
    dependencies:
      - add-default-category
      - integrate-data-api
  - id: test-functionality
    content: 测试默认显示和分类切换功能
    status: completed
    dependencies:
      - connect-ui-data
---

## Product Overview

修改商品页面加载逻辑，在页面初始化时自动显示【食品】分类的商家列表，替换原有的空白提示区。

## Core Features

- 页面加载时自动触发【食品】分类的数据请求
- 右侧区域展示该分类下的商家列表
- 保持左侧分类导航栏功能
- 支持切换分类时的列表动态更新

## Tech Stack

- 框架: 微信小程序原生框架
- 组件库: TDesign 小程序组件库
- 状态管理: 页面级状态管理

## Tech Architecture

### System Architecture

- 单页面组件架构，基于小程序页面生命周期
- 数据流向: 页面初始化 → 分类选择 → 数据请求 → 列表渲染

### Data Flow

```mermaid
flowchart LR
    A[页面onLoad] --> B[设置默认分类为食品]
    B --> C[调用商家列表API]
    C --> D{请求成功?}
    D -->|是| E[渲染商家列表]
    D -->|否| F[显示错误提示]
    E --> G[用户可切换分类]
    G --> C
```

### Module Division

- **页面模块**: goods页面，负责整体布局和生命周期管理
- **分类导航模块**: 左侧分类选择器
- **商家列表模块**: 右侧商家展示列表组件
- **数据服务模块**: 商家数据请求接口

### Key Code Structures

**分类数据结构**

```javascript
{
  id: 'food',
  name: '食品',
  icon: '/assets/food.png'
}
```

**商家数据结构**

```javascript
{
  id: 'merchant_001',
  name: '商家名称',
  category: 'food',
  rating: 4.8,
  sales: 1200,
  image: '/assets/merchant.jpg'
}
```

## Design Style

采用简洁现代的移动端列表设计风格，使用卡片式布局展示商家信息，确保清晰的视觉层次和良好的浏览体验。通过TDesign组件库实现一致的设计语言。

## Page Planning

### 商品页面

1. **顶部导航栏**: 显示"商品"标题，包含搜索入口
2. **主体内容区**: 采用左右分栏布局

- 左侧分类导航: 垂直滚动的分类列表，当前选中项高亮显示
- 右侧商家列表: 瀑布流或列表形式展示商家卡片

3. **商家卡片块**: 包含商家头像、名称、评分、销量、营业状态等信息，使用微妙的阴影和圆角设计
4. **加载状态块**: 数据加载时显示加载动画
5. **空状态块**: 某分类无商家时显示友好提示

## Interaction Design

- 页面加载时自动选择"食品"分类，右侧显示对应商家列表
- 左侧分类切换时，右侧列表平滑刷新
- 商家卡片点击跳转至商家详情页
- 下拉刷新支持重新加载当前分类数据

## Agent Extensions

### SubAgent

- **code-explorer**
- Purpose: 探索当前商品页面的代码结构，了解分类导航和数据请求逻辑
- Expected outcome: 明确现有代码架构，定位需要修改的文件和函数，理解数据接口调用方式