// 云函数：创建订单
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

/**
 * 创建订单云函数
 * @param {Object} event - 订单数据
 * @returns {Object} 订单创建结果
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const _ = db.command;
  
  const { items, address, remark, totalAmount } = event;
  
  try {
    // 验证必需参数
    if (!items || items.length === 0) {
      return {
        code: -1,
        message: '商品列表不能为空'
      };
    }
    
    if (!address || !address.name || !address.phone || !address.address) {
      return {
        code: -2,
        message: '收货信息不完整'
      };
    }
    
    // 生成订单号
    const now = new Date();
    const orderNo = `${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate()}${now.getTime().toString().slice(-6)}`;
    
    // 创建订单
    const orderResult = await db.collection('orders').add({
      data: {
        orderNo: orderNo,
        totalAmount: totalAmount,
        payAmount: totalAmount,
        discountAmount: 0,
        status: 0, // 待付款
        paymentMethod: 'wechat',
        receiverName: address.name,
        receiverPhone: address.phone,
        receiverAddress: address.address,
        remark: remark || '',
        items: items.map(item => ({
          goodsId: item.goodsId,
          goodsName: item.goodsName,
          goodsImage: item.goodsImage,
          specs: item.specs,
          price: item.price,
          quantity: item.quantity,
          amount: item.price * item.quantity
        })),
        createTime: now,
        updateTime: now,
        _openid: wxContext.OPENID
      }
    });
    
    // 添加订单日志
    await db.collection('order_logs').add({
      data: {
        orderId: orderResult._id,
        status: 0,
        statusText: '订单已创建',
        remark: '待付款',
        createTime: now,
        _openid: wxContext.OPENID
      }
    });
    
    return {
      code: 0,
      message: '订单创建成功',
      orderId: orderResult._id,
      orderNo: orderNo
    };
    
  } catch (err) {
    console.error('创建订单失败', err);
    return {
      code: -3,
      message: '订单创建失败',
      error: err.message
    };
  }
};
