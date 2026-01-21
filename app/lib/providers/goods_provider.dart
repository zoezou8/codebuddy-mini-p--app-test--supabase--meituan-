import 'package:flutter/material.dart';
import '../models/goods.dart';
import '../models/category.dart';
import '../models/merchant.dart';
import 'dart:async';

class GoodsProvider extends ChangeNotifier {
  List<Goods> _goodsList = [];
  List<Category> _categories = [];
  List<Merchant> _merchantList = [];

  List<Goods> get goodsList => _goodsList;
  List<Category> get categories => _categories;
  List<Merchant> get merchantList => _merchantList;

  bool _isLoading = false;
  bool get isLoading => _isLoading;

  String _selectedCategoryId = '';
  String get selectedCategoryId => _selectedCategoryId;

  // 加载商品列表
  Future<void> loadGoods({String categoryId = '', int page = 1}) async {
    _isLoading = true;
    notifyListeners();

    try {
      // 模拟数据加载
      await Future.delayed(const Duration(seconds: 1));

      // 这里应该调用API获取真实数据
      // final response = await ApiService.getGoodsList(categoryId: categoryId, page: page);

      // 模拟数据
      if (page == 1) {
        _goodsList = _getMockGoods();
      } else {
        _goodsList.addAll(_getMockGoods());
      }

      _selectedCategoryId = categoryId;
    } catch (e) {
      print('加载商品失败: $e');
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  // 加载分类列表
  Future<void> loadCategories() async {
    try {
      // 模拟数据加载
      await Future.delayed(const Duration(milliseconds: 500));

      // 模拟数据
      _categories = _getMockCategories();
      notifyListeners();
    } catch (e) {
      print('加载分类失败: $e');
    }
  }

  // 加载商家列表
  Future<void> loadMerchants({String categoryId = ''}) async {
    _isLoading = true;
    notifyListeners();

    try {
      // 模拟数据加载
      await Future.delayed(const Duration(seconds: 1));

      // 模拟数据
      _merchantList = _getMockMerchants(categoryId);
      _selectedCategoryId = categoryId;
    } catch (e) {
      print('加载商家失败: $e');
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  // 根据ID获取商品详情
  Future<Goods?> getGoodsDetail(String goodsId) async {
    try {
      await Future.delayed(const Duration(milliseconds: 500));

      // 从列表中查找
      return _goodsList.firstWhere(
        (goods) => goods.id == goodsId,
        orElse: () => _getMockGoods().first,
      );
    } catch (e) {
      print('获取商品详情失败: $e');
      return null;
    }
  }

  // 模拟商品数据
  List<Goods> _getMockGoods() {
    return [
      Goods(
        id: '1',
        name: '新鲜苹果',
        description: '来自山东的红富士苹果，新鲜采摘，口感甜脆',
        price: 29.9,
        originalPrice: 39.9,
        image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=format&fit=crop&w=400&h=400',
        images: [
          'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=format&fit=crop&w=400&h=400',
        ],
        categoryId: '1',
        stock: 100,
        status: 1,
        isSpecialOffer: true,
        sales: 9999,
        monthlySales: 500,
        createTime: DateTime.now(),
      ),
      Goods(
        id: '2',
        name: '新鲜蓝莓',
        description: '精选优质蓝莓，个大饱满，营养丰富',
        price: 35.0,
        originalPrice: 45.0,
        image: 'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=format&fit=crop&w=400&h=400',
        images: [
          'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=format&fit=crop&w=400&h=400',
        ],
        categoryId: '1',
        stock: 80,
        status: 1,
        isSpecialOffer: true,
        sales: 5000,
        monthlySales: 300,
        createTime: DateTime.now(),
      ),
      Goods(
        id: '3',
        name: '樱桃',
        description: '大连车厘子，色泽鲜红，口感甜润',
        price: 68.0,
        originalPrice: 88.0,
        image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=format&fit=crop&w=400&h=400',
        images: [
          'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=format&fit=crop&w=400&h=400',
        ],
        categoryId: '1',
        stock: 50,
        status: 1,
        isSpecialOffer: false,
        sales: 3000,
        monthlySales: 200,
        createTime: DateTime.now(),
      ),
    ];
  }

  // 模拟分类数据
  List<Category> _getMockCategories() {
    return [
      Category(id: '1', name: '食品', sort: 1, status: 1),
      Category(id: '2', name: '饮料', sort: 2, status: 1),
      Category(id: '3', name: '生鲜', sort: 3, status: 1),
      Category(id: '4', name: '零食', sort: 4, status: 1),
      Category(id: '5', name: '日用', sort: 5, status: 1),
      Category(id: '6', name: '个护', sort: 6, status: 1),
      Category(id: '7', name: '家居', sort: 7, status: 1),
    ];
  }

  // 模拟商家数据
  List<Merchant> _getMockMerchants(String categoryId) {
    return [
      Merchant(
        id: '1',
        name: '优选水果店',
        image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=format&fit=crop&w=200&h=200',
        categoryId: categoryId,
        rating: 4.8,
        monthlySales: 9999,
        avgPrice: 30,
        latitude: 39.9042,
        longitude: 116.4074,
        isBrand: true,
        isCollect: true,
        isFastDelivery: true,
        hasDiscount: true,
        distance: '1.5km',
        deliveryTime: '30分钟',
        status: 1,
      ),
      Merchant(
        id: '2',
        name: '美味汉堡',
        image: 'https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=format&fit=crop&w=200&h=200',
        categoryId: categoryId,
        rating: 4.6,
        monthlySales: 5000,
        avgPrice: 35,
        latitude: 39.9042,
        longitude: 116.4074,
        isBrand: false,
        isCollect: false,
        isFastDelivery: true,
        hasDiscount: false,
        distance: '2.0km',
        deliveryTime: '40分钟',
        status: 1,
      ),
    ];
  }
}
