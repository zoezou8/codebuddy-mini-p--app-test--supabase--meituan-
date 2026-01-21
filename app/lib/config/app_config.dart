class AppConfig {
  static const String appName = 'Z视界';
  static const String version = '1.0.0';

  // CloudBase配置
  static const String envId = 'cloud1-1gcs61tp64834ac3';
  static const String region = 'ap-shanghai';

  // 主题颜色
  static const Color primaryColor = Color(0xFFFFC300); // 黄色主题
  static const Color accentColor = Color(0xFFFF4444); // 价格红色
  static const Color backgroundColor = Color(0xFFF7F7F7); // 背景色
  static const Color cardBackgroundColor = Color(0xFFFFFFFF); // 卡片背景色

  // 文字颜色
  static const Color textPrimaryColor = Color(0xFF333333);
  static const Color textSecondaryColor = Color(0xFF666666);
  static const Color textHintColor = Color(0xFF999999);

  // 圆角
  static const double borderRadius = 8.0;
  static const double cardBorderRadius = 12.0;

  // 阴影
  static List<BoxShadow> cardShadow = [
    BoxShadow(
      color: Color(0x0D000000),
      offset: Offset(0, 2),
      blurRadius: 8,
    ),
  ];

  // API配置
  static const int pageSize = 20;
  static const int maxRetryCount = 3;
  static const Duration requestTimeout = Duration(seconds: 30);

  // 购物车本地存储Key
  static const String cartStorageKey = 'cart_data';
  static const String userStorageKey = 'user_info';
  static const String tokenStorageKey = 'access_token';

  // 订单状态
  static const Map<int, String> orderStatus = {
    0: '待付款',
    1: '已付款',
    2: '已发货',
    3: '已收货',
    4: '已退款',
    5: '已取消',
  };

  static const Map<int, Color> orderStatusColor = {
    0: Color(0xFFFFC107),
    1: Color(0xFF2196F3),
    2: Color(0xFF9C27B0),
    3: Color(0xFF4CAF50),
    4: Color(0xFF999999),
    5: Color(0xFF999999),
  };
}

import 'package:flutter/material.dart';
