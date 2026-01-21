import 'package:flutter/material.dart';

class CartPage extends StatefulWidget {
  const CartPage({super.key});

  @override
  State<CartPage> createState() => _CartPageState();
}

class _CartPageState extends State<CartPage> with SingleTickerProviderStateMixin {
  late TabController _tabController;
  bool _isAllSelected = false;

  // 购物车商品数据
  final List<CartItem> _cartItems = [
    CartItem(
      id: 1,
      name: '红富士苹果',
      spec: '500g / 箱装',
      image: '🍎',
      price: 15.9,
      originalPrice: 19.9,
      quantity: 2,
      discount: 4.0,
      selected: false,
      isFavorite: false,
    ),
    CartItem(
      id: 2,
      name: '草莓',
      spec: '1盒 / 约500g',
      image: '🍓',
      price: 29.9,
      originalPrice: 37.9,
      quantity: 1,
      discount: 8.0,
      selected: false,
      isFavorite: true,
    ),
    CartItem(
      id: 3,
      name: '进口香蕉',
      spec: '500g',
      image: '🍌',
      price: 9.9,
      originalPrice: 12.9,
      quantity: 1,
      discount: 3.0,
      selected: false,
      isFavorite: false,
    ),
  ];

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  // 获取当前显示的商品列表
  List<CartItem> get _filteredItems {
    if (_tabController.index == 0) {
      // 全部
      return _cartItems;
    } else {
      // 收藏
      return _cartItems.where((item) => item.isFavorite).toList();
    }
  }

  // 获取选中的商品
  List<CartItem> get _selectedItems {
    return _filteredItems.where((item) => item.selected).toList();
  }

  // 计算总数量
  int get _totalQuantity {
    return _selectedItems.fold(0, (sum, item) => sum + item.quantity);
  }

  // 计算总价
  double get _totalPrice {
    return _selectedItems.fold(0.0, (sum, item) => sum + (item.price * item.quantity));
  }

  // 计算原价总额
  double get _originalTotal {
    return _selectedItems.fold(0.0, (sum, item) => sum + (item.originalPrice * item.quantity));
  }

  // 计算总优惠
  double get _totalDiscount {
    return _selectedItems.fold(0.0, (sum, item) => sum + (item.discount * item.quantity));
  }

  // 切换单选
  void _toggleSelect(int itemId) {
    setState(() {
      final item = _cartItems.firstWhere((i) => i.id == itemId);
      item.selected = !item.selected;
      _updateSelectAll();
    });
  }

  // 切换全选
  void _toggleSelectAll() {
    setState(() {
      _isAllSelected = !_isAllSelected;
      for (var item in _filteredItems) {
        item.selected = _isAllSelected;
      }
    });
  }

  // 更新全选状态
  void _updateSelectAll() {
    if (_filteredItems.isNotEmpty) {
      _isAllSelected = _filteredItems.every((item) => item.selected);
    }
  }

  // 修改数量
  void _changeQuantity(int itemId, int delta) {
    setState(() {
      final item = _cartItems.firstWhere((i) => i.id == itemId);
      final newQuantity = item.quantity + delta;
      if (newQuantity >= 1 && newQuantity <= 99) {
        item.quantity = newQuantity;
      }
    });
  }

  // 清空购物车
  void _clearCart() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('提示'),
        content: const Text('确定要清空购物车吗？'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('取消'),
          ),
          TextButton(
            onPressed: () {
              setState(() {
                _cartItems.clear();
              });
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('购物车已清空')),
              );
            },
            child: const Text('确定'),
          ),
        ],
      ),
    );
  }

  // 结算
  void _checkout() {
    if (_selectedItems.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('请先选择要结算的商品')),
      );
      return;
    }
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('进入结算页面')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey[100],
      appBar: AppBar(
        title: const Text('购物车'),
        bottom: TabBar(
          controller: _tabController,
          onTap: (index) {
            setState(() {});
            _updateSelectAll();
          },
          tabs: const [
            Tab(text: '全部'),
            Tab(text: '收藏'),
          ],
          indicatorColor: Colors.red,
          labelColor: Colors.grey,
          unselectedLabelColor: Colors.grey,
          labelStyle: const TextStyle(fontSize: 15),
        ),
      ),
      body: Column(
        children: [
          // 活动Banner区
          _buildActivityBanner(),
          // 商品列表
          Expanded(
            child: TabBarView(
              controller: _tabController,
              children: [
                _buildCartList(),
                _buildCartList(),
              ],
            ),
          ),
        ],
      ),
      // 结算栏
      bottomNavigationBar: _selectedItems.isNotEmpty
          ? _buildCheckoutBar()
          : null,
    );
  }

  // 活动Banner区
  Widget _buildActivityBanner() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            Colors.red[50]!,
            Colors.white,
          ],
        ),
      ),
      child: SizedBox(
        height: 50,
        child: ListView(
          scrollDirection: Axis.horizontal,
          children: [
            _buildActivityItem('🎁', '新人抽奖'),
            const SizedBox(width: 12),
            _buildActivityItem('🎫', '满减优惠'),
            const SizedBox(width: 12),
            _buildActivityItem('💰', '限时秒杀'),
          ],
        ),
      ),
    ),
    );
  }

  // 活动项
  Widget _buildActivityItem(String icon, String text) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            Colors.red[400]!,
            Colors.red[600]!,
          ],
        ),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(icon, style: const TextStyle(fontSize: 16)),
          const SizedBox(width: 6),
          Text(
            text,
            style: const TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w500,
              color: Colors.white,
            ),
          ),
        ],
      ),
    );
  }

  // 购物车列表
  Widget _buildCartList() {
    final items = _filteredItems;
    if (items.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.shopping_cart_outlined, size: 64, color: Colors.grey[300]),
            const SizedBox(height: 16),
            Text(
              _tabController.index == 0 ? '购物车是空的' : '暂无收藏商品',
              style: TextStyle(fontSize: 16, color: Colors.grey[400]),
            ),
          ],
        ),
      );
    }

    return Column(
      children: [
        // 全选和清空
        Container(
          padding: const EdgeInsets.all(12),
          color: Colors.white,
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  InkWell(
                    onTap: _toggleSelectAll,
                    child: Container(
                      width: 20,
                      height: 20,
                      decoration: BoxDecoration(
                        color: _isAllSelected ? Colors.red : Colors.white,
                        border: Border.all(color: Colors.grey[300]!, width: 2),
                        shape: BoxShape.circle,
                      ),
                      child: Center(
                        child: Text(
                          '✓',
                          style: TextStyle(
                            color: _isAllSelected ? Colors.white : Colors.transparent,
                            fontSize: 12,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  const Text(
                    '全选',
                    style: TextStyle(fontSize: 14, color: Colors.black87),
                  ),
                ],
              ),
              GestureDetector(
                onTap: _clearCart,
                child: const Text(
                  '清空',
                  style: TextStyle(fontSize: 14, color: Colors.grey),
                ),
              ),
            ],
          ),
        ),
        // 商品列表
        Expanded(
          child: ListView.builder(
            padding: const EdgeInsets.all(12),
            itemCount: items.length,
            itemBuilder: (context, index) {
              return _buildCartItem(items[index]);
            },
          ),
        ),
      ],
    );
  }

  // 商品卡片
  Widget _buildCartItem(CartItem item) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.05),
            blurRadius: 8,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Row(
        children: [
          // 复选框
          InkWell(
            onTap: () => _toggleSelect(item.id),
            child: Container(
              width: 20,
              height: 20,
              decoration: BoxDecoration(
                color: item.selected ? Colors.red : Colors.white,
                border: Border.all(color: Colors.grey[300]!, width: 2),
                shape: BoxShape.circle,
              ),
              child: Center(
                child: Text(
                  '✓',
                  style: TextStyle(
                    color: item.selected ? Colors.white : Colors.transparent,
                    fontSize: 12,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
            ),
          ),
          const SizedBox(width: 12),
          // 商品图片
          Container(
            width: 80,
            height: 80,
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: [
                  const Color(0xFFFFECD2),
                  const Color(0xFFFCB69F),
                ],
              ),
              borderRadius: BorderRadius.circular(8),
            ),
            child: Center(
              child: Text(item.image, style: const TextStyle(fontSize: 40)),
            ),
          ),
          const SizedBox(width: 12),
          // 商品信息
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      item.name,
                      style: const TextStyle(
                        fontSize: 15,
                        fontWeight: FontWeight.w500,
                        color: Colors.black87,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    const SizedBox(height: 4),
                    Text(
                      item.spec,
                      style: TextStyle(fontSize: 12, color: Colors.grey[600]),
                    ),
                  ],
                ),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          children: [
                            const Text(
                              '¥',
                              style: TextStyle(
                                fontSize: 13,
                                color: Colors.red,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            Text(
                              item.price.toStringAsFixed(1),
                              style: const TextStyle(
                                fontSize: 18,
                                color: Colors.red,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                            const SizedBox(width: 6),
                            Text(
                              '¥${item.originalPrice.toStringAsFixed(1)}',
                              style: TextStyle(
                                fontSize: 12,
                                color: Colors.grey,
                                decoration: TextDecoration.lineThrough,
                              ),
                            ),
                          ],
                        ),
                        // 数量控制
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                          decoration: BoxDecoration(
                            color: Colors.grey[100],
                            borderRadius: BorderRadius.circular(20),
                          ),
                          child: Row(
                            children: [
                              InkWell(
                                onTap: () => _changeQuantity(item.id, -1),
                                child: Container(
                                  width: 24,
                                  height: 24,
                                  decoration: const BoxDecoration(
                                    color: Colors.white,
                                    shape: BoxShape.circle,
                                  ),
                                  child: const Center(
                                    child: Icon(Icons.remove, size: 16),
                                  ),
                                ),
                              ),
                              const SizedBox(width: 12),
                              Text(
                                item.quantity.toString(),
                                style: const TextStyle(
                                  fontSize: 14,
                                  color: Colors.black87,
                                ),
                              ),
                              const SizedBox(width: 12),
                              InkWell(
                                onTap: () => _changeQuantity(item.id, 1),
                                child: Container(
                                  width: 24,
                                  height: 24,
                                  decoration: const BoxDecoration(
                                    color: Colors.white,
                                    shape: BoxShape.circle,
                                  ),
                                  child: const Center(
                                    child: Icon(Icons.add, size: 16),
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(
                      '优惠 ¥${item.discount.toStringAsFixed(1)}',
                      style: TextStyle(fontSize: 11, color: Colors.red[400]),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  // 结算栏
  Widget _buildCheckoutBar() {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.05),
            blurRadius: 8,
            offset: const Offset(0, -2),
          ),
        ],
      ),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // 优惠金额
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      '优惠',
                      style: TextStyle(fontSize: 13, color: Colors.black54),
                    ),
                    Text(
                      '-¥${_totalDiscount.toStringAsFixed(2)}',
                      style: const TextStyle(
                        fontSize: 14,
                        color: Colors.red,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                // 合计金额
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      '合计',
                      style: TextStyle(fontSize: 13, color: Colors.black54),
                    ),
                    Row(
                      children: [
                        const Text(
                          '¥',
                          style: TextStyle(
                            fontSize: 14,
                            color: Colors.red,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        Text(
                          _totalPrice.toStringAsFixed(2),
                          style: const TextStyle(
                            fontSize: 22,
                            color: Colors.red,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        const SizedBox(width: 6),
                        Text(
                          '¥${_originalTotal.toStringAsFixed(2)}',
                          style: TextStyle(
                            fontSize: 12,
                            color: Colors.grey,
                            decoration: TextDecoration.lineThrough,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                // 商品数量
                Text(
                  '共$_totalQuantity件',
                  style: TextStyle(fontSize: 12, color: Colors.grey[600]),
                ),
              ],
            ),
          ),
          const SizedBox(width: 12),
          // 结算按钮
          GestureDetector(
            onTap: _checkout,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 12),
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    Colors.red[400]!,
                    Colors.red[600]!,
                  ],
                ),
                borderRadius: BorderRadius.circular(24),
              ),
              child: const Text(
                '去结算',
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w600,
                  color: Colors.white,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

// 购物车商品模型
class CartItem {
  final int id;
  final String name;
  final String spec;
  final String image;
  final double price;
  final double originalPrice;
  int quantity;
  final double discount;
  bool selected;
  final bool isFavorite;

  CartItem({
    required this.id,
    required this.name,
    required this.spec,
    required this.image,
    required this.price,
    required this.originalPrice,
    required this.quantity,
    required this.discount,
    this.selected = false,
    this.isFavorite = false,
  });
}
