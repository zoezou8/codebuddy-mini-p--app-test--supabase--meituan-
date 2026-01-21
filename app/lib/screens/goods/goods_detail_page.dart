import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../config/app_config.dart';
import '../../providers/goods_provider.dart';
import '../../providers/cart_provider.dart';
import '../../models/goods.dart';

class GoodsDetailPage extends StatefulWidget {
  final String goodsId;

  const GoodsDetailPage({super.key, required this.goodsId});

  @override
  State<GoodsDetailPage> createState() => _GoodsDetailPageState();
}

class _GoodsDetailPageState extends State<GoodsDetailPage> {
  Goods? _goods;
  int _quantity = 1;
  int _currentImageIndex = 0;

  @override
  void initState() {
    super.initState();
    _loadGoodsDetail();
  }

  Future<void> _loadGoodsDetail() async {
    final goodsProvider = context.read<GoodsProvider>();
    final goods = await goodsProvider.getGoodsDetail(widget.goodsId);
    if (mounted) {
      setState(() {
        _goods = goods;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_goods == null) {
      return const Scaffold(
        body: Center(child: CircularProgressIndicator()),
      );
    }

    return Scaffold(
      backgroundColor: AppConfig.backgroundColor,
      appBar: AppBar(
        title: const Text(
          '商品详情',
          style: TextStyle(color: Colors.black, fontSize: 20),
        ),
        backgroundColor: Colors.white,
        elevation: 0,
      ),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              children: [
                // 商品图片
                _buildGoodsImage(),

                // 商品信息
                _buildGoodsInfo(),

                // 商品描述
                _buildDescription(),
              ],
            ),
          ),

          // 底部操作栏
          _buildBottomBar(),
        ],
      ),
    );
  }

  // 商品图片
  Widget _buildGoodsImage() {
    return Container(
      height: 375,
      color: Colors.white,
      child: PageView.builder(
        itemCount: _goods!.images.length,
        onPageChanged: (index) {
          setState(() {
            _currentImageIndex = index;
          });
        },
        itemBuilder: (context, index) {
          return Image.network(
            _goods!.images[index],
            fit: BoxFit.cover,
            errorBuilder: (context, error, stackTrace) {
              return Container(
                color: Colors.grey[200],
                child: const Icon(Icons.image, size: 80),
              );
            },
          );
        },
      ),
    );
  }

  // 商品信息
  Widget _buildGoodsInfo() {
    return Container(
      margin: const EdgeInsets.only(top: 12),
      padding: const EdgeInsets.all(16),
      color: Colors.white,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // 价格
          Row(
            children: [
              Text(
                '¥${_goods!.price.toStringAsFixed(2)}',
                style: const TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                  color: AppConfig.accentColor,
                ),
              ),
              if (_goods!.originalPrice != null) ...[
                const SizedBox(width: 8),
                Text(
                  '¥${_goods!.originalPrice!.toStringAsFixed(2)}',
                  style: const TextStyle(
                    fontSize: 14,
                    color: AppConfig.textHintColor,
                    decoration: TextDecoration.lineThrough,
                  ),
                ),
              ],
            ],
          ),
          const SizedBox(height: 12),

          // 商品名称
          Text(
            _goods!.name,
            style: const TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.bold,
              color: AppConfig.textPrimaryColor,
            ),
          ),
          const SizedBox(height: 8),

          // 销量
          Text(
            '月销${_goods!.monthlySales ?? _goods!.sales}',
            style: const TextStyle(
              fontSize: 14,
              color: AppConfig.textHintColor,
            ),
          ),
        ],
      ),
    );
  }

  // 商品描述
  Widget _buildDescription() {
    return Container(
      margin: const EdgeInsets.only(top: 12),
      padding: const EdgeInsets.all(16),
      color: Colors.white,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            '商品详情',
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.bold,
              color: AppConfig.textPrimaryColor,
            ),
          ),
          const SizedBox(height: 12),
          Text(
            _goods!.description,
            style: const TextStyle(
              fontSize: 14,
              color: AppConfig.textSecondaryColor,
              height: 1.6,
            ),
          ),
        ],
      ),
    );
  }

  // 底部操作栏
  Widget _buildBottomBar() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      decoration: const BoxDecoration(
        color: Colors.white,
        boxShadow: [
          BoxShadow(
            color: Color(0x0D000000),
            offset: Offset(0, -2),
            blurRadius: 8,
          ),
        ],
      ),
      child: Row(
        children: [
          // 数量控制
          Container(
            decoration: BoxDecoration(
              border: Border.all(color: const Color(0xFFEEEEEE)),
              borderRadius: BorderRadius.circular(4),
            ),
            child: Row(
              children: [
                IconButton(
                  icon: const Icon(Icons.remove, size: 20),
                  onPressed: _quantity > 1
                      ? () {
                          setState(() {
                            _quantity--;
                          });
                        }
                      : null,
                  color: _quantity > 1 ? Colors.black : Colors.grey,
                ),
                SizedBox(
                  width: 40,
                  child: Text(
                    _quantity.toString(),
                    textAlign: TextAlign.center,
                    style: const TextStyle(fontSize: 16),
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.add, size: 20),
                  onPressed: () {
                    setState(() {
                      _quantity++;
                    });
                  },
                ),
              ],
            ),
          ),
          const SizedBox(width: 16),

          // 加入购物车
          Expanded(
            child: ElevatedButton(
              onPressed: () => _addToCart(),
              style: ElevatedButton.styleFrom(
                backgroundColor: AppConfig.primaryColor,
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(vertical: 14),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(8),
                ),
              ),
              child: const Text(
                '加入购物车',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
              ),
            ),
          ),
        ],
      ),
    );
  }

  void _addToCart() {
    final cartProvider = context.read<CartProvider>();
    cartProvider.addItem(
      CartItem(
        id: '${_goods!.id}_${DateTime.now().millisecondsSinceEpoch}',
        goodsId: _goods!.id,
        goodsName: _goods!.name,
        goodsImage: _goods!.image,
        price: _goods!.price,
        originalPrice: _goods!.originalPrice,
        quantity: _quantity,
        spec: {},
      ),
    );

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('已加入购物车'),
        duration: Duration(seconds: 1),
      ),
    );

    Navigator.pop(context);
  }
}

import '../../models/cart_item.dart';
