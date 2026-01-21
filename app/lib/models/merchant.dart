import 'package:json_annotation/json_annotation.dart';

part 'merchant.g.dart';

@JsonSerializable()
class Merchant {
  final String id;
  final String name;
  final String image;
  final String categoryId;
  final double rating;
  final int monthlySales;
  final double avgPrice;
  final double? latitude;
  final double? longitude;
  final bool isBrand;
  final bool isCollect;
  final bool isFastDelivery;
  final bool hasDiscount;
  final String? distance;
  final String? deliveryTime;
  final int status;

  Merchant({
    required this.id,
    required this.name,
    required this.image,
    required this.categoryId,
    required this.rating,
    required this.monthlySales,
    required this.avgPrice,
    this.latitude,
    this.longitude,
    this.isBrand = false,
    this.isCollect = false,
    this.isFastDelivery = false,
    this.hasDiscount = false,
    this.distance,
    this.deliveryTime,
    required this.status,
  });

  factory Merchant.fromJson(Map<String, dynamic> json) =>
      _$MerchantFromJson(json);

  Map<String, dynamic> toJson() => _$MerchantToJson(this);

  // 格式化销量
  String get formattedSales {
    if (monthlySales >= 10000) {
      return '${(monthlySales / 10000).toStringAsFixed(1)}万';
    }
    return monthlySales.toString();
  }
}
