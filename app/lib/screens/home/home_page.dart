import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../config/app_config.dart';
import '../../providers/goods_provider.dart';
import '../../providers/cart_provider.dart';
import '../../models/goods.dart';
import '../../models/category.dart';
import '../goods/goods_detail_page.dart';

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  int _selectedCategoryId = 0;
  final List<String> _banners = [
    'https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=format&fit=crop&w=750&h=400',
    'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=format&fit=crop&w=750&h=400',
    'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=format&fit=crop&w=750&h=400',
  ];

  @override
  void initState() {
    super.initState();
    _initData();
  }

  Future<void> _initData() async {
    final goodsProvider = context.read<GoodsProvider>();
    await goodsProvider.loadCategories();
    await goodsProvider.loadGoods();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppConfig.backgroundColor,
      appBar: AppBar(
        title: Text(
          AppConfig.appName,
          style: const TextStyle(
            fontSize: 20,
            fontWeight: FontWeight.bold,
            color: Colors.black,
          ),
        ),
        backgroundColor: Colors.white,
        elevation: 0,
      ),
      body: Consumer<GoodsProvider>(
        builder: (context, goodsProvider, child) {
          return Column(
            children: [
              // 搜索栏
              _buildSearchBar(),

              Expanded(
                child: ListView(
                  children: [
                    // Banner轮播图
                    _buildBanner(),

                    // 分类导航
                    _buildCategoryTabs(goodsProvider.categories),

                    // 特惠商品
                    _buildSpecialOffers(goodsProvider.goodsList),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }

  // 搜索栏
  Widget _buildSearchBar() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
      decoration: const BoxDecoration(
        color: Colors.white,
      ),
      child: Container(
        height: 36,
        decoration: BoxDecoration(
          color: const Color(0xFFF5F5F5),
          borderRadius: BorderRadius.circular(18),
        ),
        child: const Row(
          children: [
            SizedBox(width: 12),
            Icon(Icons.search, color: Colors.grey, size: 20),
            SizedBox(width: 8),
            Text(
              '搜索商品',
              style: TextStyle(
                color: AppConfig.textHintColor,
                fontSize: 14,
              ),
            ),
          ],
        ),
      ),
    );
  }

  // Banner轮播图
  Widget _buildBanner() {
    return Container(
      height: 180,
      margin: const EdgeInsets.symmetric(vertical: 12),
      child: PageView.builder(
        itemCount: _banners.length,
        itemBuilder: (context, index) {
          return Container(
            margin: const EdgeInsets.symmetric(horizontal: 16),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(AppConfig.cardBorderRadius),
              image: DecorationImage(
                image: NetworkImage(_banners[index]),
                fit: BoxFit.cover,
              ),
            ),
          );
        },
      ),
    );
  }

  // 分类导航
  Widget _buildCategoryTabs(List<Category> categories) {
    return Container(
      height: 44,
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        itemCount: categories.length,
        itemBuilder: (context, index) {
          final isSelected = index == _selectedCategoryId;
          return GestureDetector(
            onTap: () {
              setState(() {
                _selectedCategoryId = index;
              });
            },
            child: Container(
              margin: const EdgeInsets.only(right: 20),
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              decoration: BoxDecoration(
                color: isSelected ? AppConfig.primaryColor : Colors.transparent,
                borderRadius: BorderRadius.circular(22),
              ),
              child: Text(
                categories[index].name,
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: isSelected ? FontWeight.w600 : FontWeight.normal,
                  color: isSelected ? Colors.white : AppConfig.textSecondaryColor,
                ),
              ),
            ),
          );
        },
      ),
    );
  }

  // 特惠商品
  Widget _buildSpecialOffers(List<Goods> goodsList) {
    return Container(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            '特惠商品',
            style: TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.bold,
              color: AppConfig.textPrimaryColor,
            ),
          ),
          const SizedBox(height: 16),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              crossAxisSpacing: 12,
              mainAxisSpacing: 12,
              childAspectRatio: 0.75,
            ),
            itemCount: goodsList.take(6).length,
            itemBuilder: (context, index) {
              return _buildGoodsCard(goodsList[index]);
            },
          ),
        ],
      ),
    );
  }

  // 商品卡片
  Widget _buildGoodsCard(Goods goods) {
    return GestureDetector(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) => GoodsDetailPage(goodsId: goods.id),
          ),
        );
      },
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(AppConfig.cardBorderRadius),
          boxShadow: AppConfig.cardShadow,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // 商品图片
            Expanded(
              child: Stack(
                children: [
                  ClipRRect(
                    borderRadius: const BorderRadius.vertical(
                      top: Radius.circular(AppConfig.cardBorderRadius),
                    ),
                    child: Image.network(
                      goods.image,
                      width: double.infinity,
                      fit: BoxFit.cover,
                      errorBuilder: (context, error, stackTrace) {
                        return Container(
                          color: Colors.grey[200],
                          child: const Icon(Icons.error_outline, size: 40),
                        );
                      },
                    ),
                  ),
                  if (goods.isSpecialOffer)
                    Positioned(
                      top: 8,
                      left: 8,
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 8,
                          vertical: 4,
                        ),
                        decoration: BoxDecoration(
                          color: AppConfig.accentColor,
                          borderRadius: BorderRadius.circular(4),
                        ),
                        child: Text(
                          '特惠',
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 12,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ),
                ],
              ),
            ),
            // 商品信息
            Padding(
              padding: const EdgeInsets.all(8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    goods.name,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w500,
                      color: AppConfig.textPrimaryColor,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Row(
                    children: [
                      Text(
                        '¥${goods.price.toStringAsFixed(2)}',
                        style: const TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                          color: AppConfig.accentColor,
                        ),
                      ),
                      if (goods.originalPrice != null) ...[
                        const SizedBox(width: 4),
                        Text(
                          '¥${goods.originalPrice!.toStringAsFixed(2)}',
                          style: const TextStyle(
                            fontSize: 12,
                            color: AppConfig.textHintColor,
                            decoration: TextDecoration.lineThrough,
                          ),
                        ),
                      ],
                    ],
                  ),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        '月销${goods.monthlySales ?? 0}',
                        style: const TextStyle(
                          fontSize: 12,
                          color: AppConfig.textHintColor,
                        ),
                      ),
                      Consumer<CartProvider>(
                        builder: (context, cartProvider, child) {
                          return GestureDetector(
                            onTap: () => _addToCart(goods),
                            child: Container(
                              width: 24,
                              height: 24,
                              decoration: BoxDecoration(
                                color: AppConfig.primaryColor,
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: const Icon(
                                Icons.add,
                                size: 16,
                                color: Colors.white,
                              ),
                            ),
                          );
                        },
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _addToCart(Goods goods) {
    final cartProvider = context.read<CartProvider>();
    cartProvider.addItem(
      CartItem(
        id: '${goods.id}_${DateTime.now().millisecondsSinceEpoch}',
        goodsId: goods.id,
        goodsName: goods.name,
        goodsImage: goods.image,
        price: goods.price,
        originalPrice: goods.originalPrice,
        quantity: 1,
        spec: {},
      ),
    );

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('已加入购物车'),
        duration: Duration(seconds: 1),
      ),
    );
  }
}

import '../../models/cart_item.dart';
