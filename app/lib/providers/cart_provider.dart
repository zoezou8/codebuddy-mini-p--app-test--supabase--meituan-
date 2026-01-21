import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/cart_item.dart';
import '../config/app_config.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';

class CartProvider extends ChangeNotifier {
  List<CartItem> _items = [];

  List<CartItem> get items => _items;

  // 获取选中的商品
  List<CartItem> get selectedItems =>
      _items.where((item) => item.selected).toList();

  // 获取选中商品数量
  int get selectedCount => selectedItems.length;

  // 获取商品总数
  int get totalCount => _items.length;

  // 获取选中商品总价
  double get selectedTotalPrice =>
      selectedItems.fold(0.0, (sum, item) => sum + item.subtotal);

  // 获取所有商品总价
  double get totalPrice =>
      _items.fold(0.0, (sum, item) => sum + item.subtotal);

  // 全选状态
  bool get isAllSelected =>
      _items.isNotEmpty && _items.every((item) => item.selected);

  CartProvider() {
    _loadCartFromStorage();
  }

  // 从本地存储加载购物车
  Future<void> _loadCartFromStorage() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final cartJson = prefs.getString(AppConfig.cartStorageKey);
      if (cartJson != null) {
        final List<dynamic> decoded = jsonDecode(cartJson);
        _items = decoded.map((e) => CartItem.fromJson(e)).toList();
        notifyListeners();
      }
    } catch (e) {
      print('加载购物车失败: $e');
    }
  }

  // 保存购物车到本地存储
  Future<void> _saveCartToStorage() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final cartJson = jsonEncode(_items.map((e) => e.toJson()).toList());
      await prefs.setString(AppConfig.cartStorageKey, cartJson);
    } catch (e) {
      print('保存购物车失败: $e');
    }
  }

  // 添加商品到购物车
  Future<void> addItem(CartItem item) async {
    // 检查是否已存在相同规格的商品
    final existingIndex = _items.indexWhere((cartItem) =>
        cartItem.goodsId == item.goodsId &&
        _jsonEquals(cartItem.spec, item.spec));

    if (existingIndex != -1) {
      // 已存在，增加数量
      _items[existingIndex] = CartItem(
        id: _items[existingIndex].id,
        goodsId: item.goodsId,
        goodsName: item.goodsName,
        goodsImage: item.goodsImage,
        price: item.price,
        originalPrice: item.originalPrice,
        quantity: _items[existingIndex].quantity + item.quantity,
        spec: item.spec,
        selected: true,
      );
    } else {
      // 不存在，添加新商品
      _items.add(item);
    }

    await _saveCartToStorage();
    notifyListeners();
  }

  // 更新商品数量
  Future<void> updateQuantity(String id, int quantity) async {
    if (quantity <= 0) {
      await removeItem(id);
      return;
    }

    final index = _items.indexWhere((item) => item.id == id);
    if (index != -1) {
      _items[index] = CartItem(
        id: _items[index].id,
        goodsId: _items[index].goodsId,
        goodsName: _items[index].goodsName,
        goodsImage: _items[index].goodsImage,
        price: _items[index].price,
        originalPrice: _items[index].originalPrice,
        quantity: quantity,
        spec: _items[index].spec,
        selected: _items[index].selected,
      );

      await _saveCartToStorage();
      notifyListeners();
    }
  }

  // 切换商品选中状态
  Future<void> toggleItemSelect(String id) async {
    final index = _items.indexWhere((item) => item.id == id);
    if (index != -1) {
      _items[index] = CartItem(
        id: _items[index].id,
        goodsId: _items[index].goodsId,
        goodsName: _items[index].goodsName,
        goodsImage: _items[index].goodsImage,
        price: _items[index].price,
        originalPrice: _items[index].originalPrice,
        quantity: _items[index].quantity,
        spec: _items[index].spec,
        selected: !_items[index].selected,
      );

      await _saveCartToStorage();
      notifyListeners();
    }
  }

  // 全选/取消全选
  Future<void> toggleAllSelect(bool select) async {
    _items = _items.map((item) {
      return CartItem(
        id: item.id,
        goodsId: item.goodsId,
        goodsName: item.goodsName,
        goodsImage: item.goodsImage,
        price: item.price,
        originalPrice: item.originalPrice,
        quantity: item.quantity,
        spec: item.spec,
        selected: select,
      );
    }).toList();

    await _saveCartToStorage();
    notifyListeners();
  }

  // 删除商品
  Future<void> removeItem(String id) async {
    _items.removeWhere((item) => item.id == id);
    await _saveCartToStorage();
    notifyListeners();
  }

  // 批量删除选中的商品
  Future<void> removeSelectedItems() async {
    _items.removeWhere((item) => item.selected);
    await _saveCartToStorage();
    notifyListeners();
  }

  // 清空购物车
  Future<void> clearCart() async {
    _items.clear();
    await _saveCartToStorage();
    notifyListeners();
  }

  // 判断购物车是否为空
  bool get isEmpty => _items.isEmpty;

  // JSON比较工具
  bool _jsonEquals(Map<dynamic, dynamic>? a, Map<dynamic, dynamic>? b) {
    if (a == null && b == null) return true;
    if (a == null || b == null) return false;
    if (a.length != b.length) return false;

    for (var key in a.keys) {
      if (!b.containsKey(key)) return false;
      if (a[key] != b[key]) return false;
    }

    return true;
  }
}
