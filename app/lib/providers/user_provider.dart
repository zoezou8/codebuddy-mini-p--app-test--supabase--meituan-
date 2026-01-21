import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../config/app_config.dart';

class UserProvider extends ChangeNotifier {
  String? _openid;
  String? _nickname;
  String? _avatar;
  double _balance = 0;
  int _points = 0;
  int _coupons = 0;

  String? get openid => _openid;
  String? get nickname => _nickname ?? '微信用户';
  String? get avatar => _avatar;
  double get balance => _balance;
  int get points => _points;
  int get coupons => _coupons;

  bool get isLoggedIn => _openid != null;

  UserProvider() {
    _loadUserInfo();
  }

  // 从本地存储加载用户信息
  Future<void> _loadUserInfo() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      _openid = prefs.getString(AppConfig.tokenStorageKey);
      _nickname = prefs.getString('${AppConfig.userStorageKey}_nickname');
      _avatar = prefs.getString('${AppConfig.userStorageKey}_avatar');
      _balance = prefs.getDouble('${AppConfig.userStorageKey}_balance') ?? 0;
      _points = prefs.getInt('${AppConfig.userStorageKey}_points') ?? 0;
      _coupons = prefs.getInt('${AppConfig.userStorageKey}_coupons') ?? 0;
      notifyListeners();
    } catch (e) {
      print('加载用户信息失败: $e');
    }
  }

  // 保存用户信息到本地存储
  Future<void> _saveUserInfo() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      if (_openid != null) {
        await prefs.setString(AppConfig.tokenStorageKey, _openid!);
      }
      if (_nickname != null) {
        await prefs.setString('${AppConfig.userStorageKey}_nickname', _nickname!);
      }
      if (_avatar != null) {
        await prefs.setString('${AppConfig.userStorageKey}_avatar', _avatar!);
      }
      await prefs.setDouble('${AppConfig.userStorageKey}_balance', _balance);
      await prefs.setInt('${AppConfig.userStorageKey}_points', _points);
      await prefs.setInt('${AppConfig.userStorageKey}_coupons', _coupons);
    } catch (e) {
      print('保存用户信息失败: $e');
    }
  }

  // 登录
  Future<void> login(String openid, {String? nickname, String? avatar}) async {
    _openid = openid;
    _nickname = nickname ?? _nickname;
    _avatar = avatar ?? _avatar;
    await _saveUserInfo();
    notifyListeners();
  }

  // 登出
  Future<void> logout() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.remove(AppConfig.tokenStorageKey);
      _openid = null;
      _nickname = null;
      _avatar = null;
      _balance = 0;
      _points = 0;
      _coupons = 0;
      notifyListeners();
    } catch (e) {
      print('登出失败: $e');
    }
  }

  // 更新用户信息
  Future<void> updateUserInfo({
    String? nickname,
    String? avatar,
    double? balance,
    int? points,
    int? coupons,
  }) async {
    _nickname = nickname ?? _nickname;
    _avatar = avatar ?? _avatar;
    _balance = balance ?? _balance;
    _points = points ?? _points;
    _coupons = coupons ?? _coupons;
    await _saveUserInfo();
    notifyListeners();
  }
}
