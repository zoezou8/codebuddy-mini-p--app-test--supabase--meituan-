import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../config/app_config.dart';
import '../../providers/user_provider.dart';

class UserPage extends StatelessWidget {
  const UserPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppConfig.backgroundColor,
      appBar: AppBar(
        title: const Text(
          '我的',
          style: TextStyle(color: Colors.black, fontSize: 20),
        ),
        backgroundColor: Colors.white,
        elevation: 0,
      ),
      body: ListView(
        children: [
          // 用户卡片
          _buildUserCard(context),

          const SizedBox(height: 12),

          // 订单状态
          _buildOrderStatus(),

          const SizedBox(height: 12),

          // 功能菜单
          _buildMenuSection(),
        ],
      ),
    );
  }

  // 用户卡片
  Widget _buildUserCard(BuildContext context) {
    return Consumer<UserProvider>(
      builder: (context, userProvider, child) {
        return Container(
          margin: const EdgeInsets.all(16),
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [Color(0xFFFFC300), Color(0xFFFFD54F)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(16),
          ),
          child: Row(
            children: [
              // 头像
              CircleAvatar(
                radius: 32,
                backgroundColor: Colors.white,
                backgroundImage: userProvider.avatar != null
                    ? NetworkImage(userProvider.avatar!)
                    : null,
                child: userProvider.avatar == null
                    ? const Icon(Icons.person, size: 40, color: Colors.grey)
                    : null,
              ),
              const SizedBox(width: 16),

              // 用户信息
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      userProvider.nickname ?? '未登录',
                      style: const TextStyle(
                        fontSize: 20,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: Colors.white.withOpacity(0.3),
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Text(
                        userProvider.isLoggedIn ? '已登录' : '点击登录',
                        style: const TextStyle(
                          fontSize: 12,
                          color: Colors.white,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  // 订单状态
  Widget _buildOrderStatus() {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16),
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(AppConfig.cardBorderRadius),
        boxShadow: AppConfig.cardShadow,
      ),
      child: Column(
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text(
                '我的订单',
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.bold,
                  color: AppConfig.textPrimaryColor,
                ),
              ),
              GestureDetector(
                onTap: () {
                  // 跳转到订单列表
                },
                child: const Row(
                  children: [
                    Text(
                      '全部订单',
                      style: TextStyle(
                        fontSize: 13,
                        color: AppConfig.textHintColor,
                      ),
                    ),
                    Icon(
                      Icons.chevron_right,
                      size: 16,
                      color: AppConfig.textHintColor,
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 20),

          // 订单状态图标
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              _buildOrderStatusItem('待付款', Icons.payment_outlined, 2),
              _buildOrderStatusItem('待发货', Icons.inventory_2_outlined, 3),
              _buildOrderStatusItem('待收货', Icons.local_shipping_outlined, 5),
              _buildOrderStatusItem('已完成', Icons.check_circle_outline, 5),
            ],
          ),
        ],
      ),
    );
  }

  // 订单状态项
  Widget _buildOrderStatusItem(String title, IconData icon, int count) {
    return GestureDetector(
      onTap: () {
        // 跳转到对应订单列表
      },
      child: Column(
        children: [
          Stack(
            children: [
              Icon(icon, size: 28, color: AppConfig.textSecondaryColor),
              if (count > 0)
                Positioned(
                  right: -6,
                  top: -6,
                  child: Container(
                    padding: const EdgeInsets.all(4),
                    decoration: BoxDecoration(
                      color: AppConfig.accentColor,
                      borderRadius: BorderRadius.circular(10),
                    ),
                    constraints: const BoxConstraints(
                      minWidth: 18,
                      minHeight: 18,
                    ),
                    child: Text(
                      count.toString(),
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 10,
                        fontWeight: FontWeight.bold,
                      ),
                      textAlign: TextAlign.center,
                    ),
                  ),
                ),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            title,
            style: const TextStyle(
              fontSize: 12,
              color: AppConfig.textSecondaryColor,
            ),
          ),
        ],
      ),
    );
  }

  // 功能菜单
  Widget _buildMenuSection() {
    final menuItems = [
      {'icon': Icons.location_on_outlined, 'title': '收货地址'},
      {'icon': Icons.star_outline, 'title': '我的收藏'},
      {'icon': Icons.confirmation_number_outlined, 'title': '优惠券'},
      {'icon': Icons.card_giftcard_outlined, 'title': '积分商城'},
      {'icon': Icons.headset_mic_outlined, 'title': '联系客服'},
      {'icon': Icons.settings_outlined, 'title': '设置'},
    ];

    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(AppConfig.cardBorderRadius),
        boxShadow: AppConfig.cardShadow,
      ),
      child: ListView.separated(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        itemCount: menuItems.length,
        separatorBuilder: (context, index) => Divider(
          height: 1,
          color: Colors.grey[200],
          indent: 56,
        ),
        itemBuilder: (context, index) {
          final item = menuItems[index];
          return ListTile(
            leading: Icon(
              item['icon'] as IconData,
              color: AppConfig.textSecondaryColor,
            ),
            title: Text(
              item['title'] as String,
              style: const TextStyle(
                fontSize: 15,
                color: AppConfig.textPrimaryColor,
              ),
            ),
            trailing: const Icon(
              Icons.chevron_right,
              color: AppConfig.textHintColor,
            ),
            onTap: () {
              // 跳转到对应页面
            },
          );
        },
      ),
    );
  }
}
