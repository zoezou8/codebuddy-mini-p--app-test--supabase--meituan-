import 'package:json_annotation/json_annotation.dart';

part 'order.g.dart';

@JsonSerializable()
class Order {
  final String id;
  final String orderNo;
  final int status;
  final double totalAmount;
  final double payAmount;
  final double discountAmount;
  final String paymentMethod;
  final String receiverName;
  final String receiverPhone;
  final String receiverAddress;
  final List<OrderItem> items;
  final String? remark;
  final DateTime createTime;
  final DateTime? payTime;
  final DateTime? updateTime;

  Order({
    required this.id,
    required this.orderNo,
    required this.status,
    required this.totalAmount,
    required this.payAmount,
    required this.discountAmount,
    required this.paymentMethod,
    required this.receiverName,
    required this.receiverPhone,
    required this.receiverAddress,
    required this.items,
    this.remark,
    required this.createTime,
    this.payTime,
    this.updateTime,
  });

  factory Order.fromJson(Map<String, dynamic> json) => _$OrderFromJson(json);

  Map<String, dynamic> toJson() => _$OrderToJson(this);
}

@JsonSerializable()
class OrderItem {
  final String goodsId;
  final String goodsName;
  final String goodsImage;
  final Map<String, dynamic> specs;
  final double price;
  final int quantity;
  final double amount;

  OrderItem({
    required this.goodsId,
    required this.goodsName,
    required this.goodsImage,
    required this.specs,
    required this.price,
    required this.quantity,
    required this.amount,
  });

  factory OrderItem.fromJson(Map<String, dynamic> json) =>
      _$OrderItemFromJson(json);

  Map<String, dynamic> toJson() => _$OrderItemToJson(this);
}
