import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../config/app_config.dart';
import '../../providers/goods_provider.dart';
import '../../models/merchant.dart';
import '../../models/category.dart';
import 'goods_detail_page.dart';

class GoodsListPage extends StatefulWidget {
  const GoodsListPage({super.key});

  @override
  State<GoodsListPage> createState() => _GoodsListPageState();
}

class _GoodsListPageState extends State<GoodsListPage> {
  int _selectedCategoryIndex = 0;
  String _sortType = 'default';

  final List<Map<String, dynamic>> _filters = [
    {'name': '综合排序', 'value': 'default', 'active': true},
    {'name': '销量最高', 'value': 'sales', 'active': false},
    {'name': '距离最近', 'value': 'distance', 'active': false},
    {'name': '评分最高', 'value': 'rating', 'active': false},
  ];

  @override
  void initState() {
    super.initState();
    _initData();
  }

  Future<void> _initData() async {
    final goodsProvider = context.read<GoodsProvider>();
    await goodsProvider.loadCategories();
    await goodsProvider.loadMerchants();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppConfig.backgroundColor,
      appBar: AppBar(
        title: const Text(
          '商品',
          style: TextStyle(color: Colors.black, fontSize: 20),
        ),
        backgroundColor: Colors.white,
        elevation: 0,
      ),
      body: Consumer<GoodsProvider>(
        builder: (context, goodsProvider, child) {
          return Row(
            children: [
              // 左侧分类
              _buildCategoryMenu(goodsProvider.categories),

              // 右侧列表
              Expanded(
                child: Column(
                  children: [
                    // 筛选栏
                    _buildFilterBar(),

                    // 商家列表
                    Expanded(
                      child: goodsProvider.isLoading
                          ? const Center(child: CircularProgressIndicator())
                          : ListView.builder(
                              itemCount: goodsProvider.merchantList.length,
                              itemBuilder: (context, index) {
                                return _buildMerchantCard(
                                    goodsProvider.merchantList[index]);
                              },
                            ),
                    ),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }

  // 左侧分类菜单
  Widget _buildCategoryMenu(List<Category> categories) {
    return Container(
      width: 90,
      color: const Color(0xFFF5F5F5),
      child: ListView.builder(
        itemCount: categories.length,
        itemBuilder: (context, index) {
          final isSelected = index == _selectedCategoryIndex;
          return GestureDetector(
            onTap: () {
              setState(() {
                _selectedCategoryIndex = index;
              });
              // 切换分类
              context
                  .read<GoodsProvider>()
                  .loadMerchants(categoryId: categories[index].id);
            },
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 16),
              decoration: BoxDecoration(
                color: isSelected ? Colors.white : const Color(0xFFF5F5F5),
                border: Border(
                  left: BorderSide(
                    color: isSelected ? AppConfig.primaryColor : Colors.transparent,
                    width: 3,
                  ),
                ),
              ),
              child: Center(
                child: Text(
                  categories[index].name,
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                    color: isSelected
                        ? AppConfig.primaryColor
                        : AppConfig.textSecondaryColor,
                  ),
                ),
              ),
            ),
          );
        },
      ),
    );
  }

  // 筛选栏
  Widget _buildFilterBar() {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: const BoxDecoration(
        color: Colors.white,
        border: Border(
          bottom: BorderSide(color: Color(0xFFEEEEEE)),
        ),
      ),
      child: Row(
        children: _filters.map((filter) {
          return Expanded(
            child: GestureDetector(
              onTap: () {
                setState(() {
                  _sortType = filter['value'];
                  for (var f in _filters) {
                    f['active'] = f['value'] == filter['value'];
                  }
                });
              },
              child: Container(
                alignment: Alignment.center,
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      filter['name'],
                      style: TextStyle(
                        fontSize: 13,
                        color: filter['active']
                            ? AppConfig.primaryColor
                            : AppConfig.textSecondaryColor,
                      ),
                    ),
                    if (filter['active'])
                      const Icon(
                        Icons.arrow_drop_down,
                        color: AppConfig.primaryColor,
                        size: 18,
                      ),
                  ],
                ),
              ),
            ),
          );
        }).toList(),
      ),
    );
  }

  // 商家卡片
  Widget _buildMerchantCard(Merchant merchant) {
    return GestureDetector(
      onTap: () {
        // 跳转到商家详情页
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('${merchant.name} - 暂未实现')),
        );
      },
      child: Container(
        margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(AppConfig.cardBorderRadius),
          boxShadow: AppConfig.cardShadow,
        ),
        child: Row(
          children: [
            // 商家图片
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.network(
                merchant.image,
                width: 70,
                height: 70,
                fit: BoxFit.cover,
                errorBuilder: (context, error, stackTrace) {
                  return Container(
                    width: 70,
                    height: 70,
                    color: Colors.grey[200],
                    child: const Icon(Icons.store, size: 30),
                  );
                },
              ),
            ),
            const SizedBox(width: 12),
            // 商家信息
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Text(
                        merchant.name,
                        style: const TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.bold,
                          color: AppConfig.textPrimaryColor,
                        ),
                      ),
                      if (merchant.isBrand) ...[
                        const SizedBox(width: 4),
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 4,
                            vertical: 2,
                          ),
                          decoration: BoxDecoration(
                            color: AppConfig.primaryColor,
                            borderRadius: BorderRadius.circular(2),
                          ),
                          child: const Text(
                            '品牌',
                            style: TextStyle(
                              color: Colors.white,
                              fontSize: 10,
                            ),
                          ),
                        ),
                      ],
                    ],
                  ),
                  const SizedBox(height: 6),
                  Row(
                    children: [
                      const Icon(Icons.star, color: Colors.orange, size: 14),
                      const SizedBox(width: 2),
                      Text(
                        merchant.rating.toString(),
                        style: const TextStyle(
                          fontSize: 12,
                          color: AppConfig.textSecondaryColor,
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        '月售${merchant.formattedSales}',
                        style: const TextStyle(
                          fontSize: 12,
                          color: AppConfig.textSecondaryColor,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '¥${merchant.avgPrice.toStringAsFixed(0)}人均',
                    style: const TextStyle(
                      fontSize: 12,
                      color: AppConfig.textHintColor,
                    ),
                  ),
                  Row(
                    children: [
                      if (merchant.distance != null)
                        Text(
                          merchant.distance!,
                          style: const TextStyle(
                            fontSize: 12,
                            color: AppConfig.textHintColor,
                          ),
                        ),
                      if (merchant.deliveryTime != null) ...[
                        const SizedBox(width: 8),
                        Text(
                          merchant.deliveryTime!,
                          style: const TextStyle(
                            fontSize: 12,
                            color: AppConfig.textHintColor,
                          ),
                        ),
                      ],
                      if (merchant.isFastDelivery) ...[
                        const SizedBox(width: 8),
                        const Text(
                          '准时达',
                          style: TextStyle(
                            fontSize: 12,
                            color: AppConfig.primaryColor,
                          ),
                        ),
                      ],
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
}
