import 'package:json_annotation/json_annotation.dart';

part 'goods.g.dart';

@JsonSerializable()
class Goods {
  final String id;
  final String name;
  final String description;
  final double price;
  @JsonKey(name: 'originalPrice')
  final double? originalPrice;
  final String image;
  final List<String> images;
  final String categoryId;
  final int stock;
  final int status;
  @JsonKey(name: 'isSpecialOffer')
  final bool isSpecialOffer;
  final int sales;
  @JsonKey(name: 'monthlySales')
  final int? monthlySales;
  final List<Spec>? specs;

  @JsonKey(name: 'createTime')
  final DateTime? createTime;

  Goods({
    required this.id,
    required this.name,
    required this.description,
    required this.price,
    this.originalPrice,
    required this.image,
    required this.images,
    required this.categoryId,
    required this.stock,
    required this.status,
    required this.isSpecialOffer,
    required this.sales,
    this.monthlySales,
    this.specs,
    this.createTime,
  });

  factory Goods.fromJson(Map<String, dynamic> json) => _$GoodsFromJson(json);

  Map<String, dynamic> toJson() => _$GoodsToJson(this);

  // 获取折扣率
  double get discountRate {
    if (originalPrice == null || originalPrice == 0) return 0;
    return ((originalPrice! - price) / originalPrice! * 100);
  }
}

@JsonSerializable()
class Spec {
  final String name;
  final List<String> options;

  Spec({
    required this.name,
    required this.options,
  });

  factory Spec.fromJson(Map<String, dynamic> json) => _$SpecFromJson(json);

  Map<String, dynamic> toJson() => _$SpecToJson(this);
}
