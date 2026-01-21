# Z视界 Flutter App

基于Flutter开发的跨平台移动应用，与微信小程序共享CloudBase数据库。

## 项目概述

Z视界是一款电商应用，提供商品浏览、购物车、订单管理等功能。

## 技术栈

- **框架**: Flutter 3.0+
- **语言**: Dart
- **状态管理**: Provider
- **网络请求**: Dio
- **本地存储**: SharedPreferences + Hive
- **图片加载**: cached_network_image

## 项目结构

```
app/
├── lib/
│   ├── config/              # 配置文件
│   │   └── app_config.dart
│   ├── models/              # 数据模型
│   │   ├── goods.dart
│   │   ├── category.dart
│   │   ├── merchant.dart
│   │   ├── cart_item.dart
│   │   └── order.dart
│   ├── providers/           # 状态管理
│   │   ├── cart_provider.dart
│   │   ├── goods_provider.dart
│   │   └── user_provider.dart
│   ├── screens/             # 页面
│   │   ├── home/            # 首页
│   │   ├── goods/           # 商品
│   │   ├── cart/            # 购物车
│   │   └── user/            # 用户中心
│   ├── widgets/             # 组件
│   └── main.dart            # 入口文件
├── assets/                   # 资源文件
│   ├── images/
│   ├── icons/
│   └── fonts/
└── pubspec.yaml             # 项目配置
```

## 功能模块

### 已实现功能

- ✅ 首页：Banner轮播、分类导航、特惠商品
- ✅ 商品列表：分类筛选、商家展示
- ✅ 商品详情：图片预览、规格选择、数量控制
- ✅ 优惠券：优惠券列表、可用/已过期切换、立即使用
- ✅ 用户中心：用户信息、订单状态、功能菜单

### 待实现功能

- ⏳ 订单流程（下单、支付、订单详情）
- ⏳ 商品搜索
- ⏳ 地址管理
- ⏳ 收藏功能
- ⏳ 购物车功能（可选，如需可添加）

## 安装与运行

### 环境要求

- Flutter SDK 3.0+
- Dart 3.0+
- Android Studio / Xcode

### 安装依赖

```bash
cd app
flutter pub get
```

### 运行应用

```bash
# 运行在模拟器
flutter run

# 运行在特定设备
flutter run -d <device-id>

# 构建iOS版本
flutter build ios

# 构建Android版本
flutter build apk
```

## 数据库配置

应用使用腾讯CloudBase作为后端服务：

```dart
class AppConfig {
  static const String envId = 'cloud1-1gcs61tp64834ac3';
  static const String region = 'ap-shanghai';
}
```

## 数据模型

### 商品（Goods）

```dart
Goods {
  id: String
  name: String
  description: String
  price: double
  originalPrice: double?
  image: String
  images: List<String>
  categoryId: String
  stock: int
  status: int
  isSpecialOffer: bool
  sales: int
  monthlySales: int?
  specs: List<Spec>?
  createTime: DateTime?
}
```

### 购物车（CartItem）

```dart
CartItem {
  id: String
  goodsId: String
  goodsName: String
  goodsImage: String
  price: double
  originalPrice: double?
  quantity: int
  spec: Map<String, dynamic>
  selected: bool
}
```

## 状态管理

使用Provider进行状态管理：

- **CartProvider**: 管理购物车状态
- **GoodsProvider**: 管理商品和商家数据
- **UserProvider**: 管理用户信息

## 页面布局

应用采用底部导航栏设计，包含4个主要标签页：

1. **首页**: Banner、分类、特惠商品
2. **商品**: 商品列表、商家展示
3. **优惠券**: 优惠券列表、可用/已过期切换
4. **我的**: 用户信息、订单、设置

## 设备适配

应用支持iPhone 10以上版本及历史机型，使用响应式布局自动适配不同屏幕尺寸。

## UI设计

- **主色调**: 黄色 (#FFC300)
- **价格色**: 红色 (#FF4444)
- **背景色**: 浅灰色 (#F7F7F7)
- **圆角**: 12px
- **阴影**: 0 2 12 rgba(0,0,0,0.05)

## 注意事项

1. 当前使用模拟数据，需要配置真实的CloudBase API接口
2. 部分功能尚未完全实现，如订单支付、地址管理等
3. 需要配置正确的签名证书才能发布到App Store

## 许可证

Copyright © 2026 Z视界
