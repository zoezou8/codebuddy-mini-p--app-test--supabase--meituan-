// pages/order/order-detail.js
const app = getApp();
const cloudbase = require('../../utils/cloudbase.js');
const { formatTime, showSuccess, showError, showLoading, hideLoading } = require('../../utils/util.js');

Page({
  data: {
    orderId: '',
    orderInfo: null,
    statusText: '',
    statusColor: '',
    orderNo: '',
    totalAmount: 0,
    payAmount: 0,
    discountAmount: 0,
    receiverName: '',
    receiverPhone: '',
    receiverAddress: '',
    remark: '',
    paymentMethod: '',
    transactionId: '',
    createTime: '',
    payTime: '',
    productList: [],
    logisticsInfo: null,
    isLoading: true
  },

  onLoad(options) {
    const { orderId } = options;
    if (!orderId) {
      wx.showToast({
        title: '订单ID不存在',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
      return;
    }
    
    this.setData({ orderId });
    this.fetchOrderDetail(orderId);
  },

  onPullDownRefresh() {
    this.fetchOrderDetail(this.data.orderId);
  },

  // 获取订单详情
  async fetchOrderDetail(orderId) {
    try {
      showLoading('加载中...');
      
      const db = cloudbase.getDatabase();
      
      const res = await db.collection('orders')
        .doc(orderId)
        .get();
      
      hideLoading();
      
      if (!res.data || res.data.length === 0) {
        showError('订单不存在');
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
        return;
      }
      
      const order = res.data[0];
      
      // 格式化数据
      const statusMap = {
        0: { text: '待付款', color: '#FFC107' },
        1: { text: '已付款', color: '#4CAF50' },
        2: { text: '已发货', color: '#2196F3' },
        3: { text: '已完成', color: '#4CAF50' },
        4: { text: '已退款', color: '#999999' },
        5: { text: '已取消', color: '#999999' }
      };
      
      const statusInfo = statusMap[order.status] || { text: '未知', color: '#999999' };
      
      // 格式化支付方式
      const paymentMethodMap = {
        'wechat': '微信支付',
        'alipay': '支付宝',
        'balance': '余额支付'
      };
      
      this.setData({
        orderInfo: order,
        orderNo: order.orderNo || '',
        totalAmount: parseFloat(order.totalAmount || 0).toFixed(2),
        payAmount: parseFloat(order.payAmount || 0).toFixed(2),
        discountAmount: parseFloat(order.discountAmount || 0).toFixed(2),
        receiverName: order.receiverName || '',
        receiverPhone: order.receiverPhone || '',
        receiverAddress: order.receiverAddress || '',
        remark: order.remark || '',
        paymentMethod: paymentMethodMap[order.paymentMethod] || order.paymentMethod || '',
        transactionId: order.transactionId || '',
        createTime: formatTime(new Date(order.createTime)),
        payTime: order.payTime ? formatTime(new Date(order.payTime)) : '-',
        statusText: statusInfo.text,
        statusColor: statusInfo.color,
        productList: order.items || [],
        logisticsInfo: order.logisticsInfo || null,
        isLoading: false
      });
      
    } catch (err) {
      hideLoading();
      console.error('获取订单详情失败', err);
      showError('加载失败，请重试');
    }
  },

  // 复制订单号
  handleCopyOrderNo() {
    const { orderNo } = this.data;
    wx.setClipboardData({
      data: orderNo,
      success: () => {
        showSuccess('订单号已复制');
      }
    });
  },

  // 联系客服
  handleContactService() {
    wx.showModal({
      title: '联系客服',
      content: '是否拨打客服电话？',
      confirmText: '拨打',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.makePhoneCall({
            phoneNumber: '400-123-4567'
          });
        }
      }
    });
  },

  // 取消订单
  handleCancelOrder() {
    wx.showModal({
      title: '取消订单',
      content: '确认要取消该订单吗？',
      confirmText: '确认取消',
      confirmColor: '#FA5151',
      cancelText: '再想想',
      success: async (res) => {
        if (res.confirm) {
          try {
            showLoading('处理中...');
            
            const db = cloudbase.getDatabase();
            await db.collection('orders')
              .doc(this.data.orderId)
              .update({
                status: 5,
                updateTIme: new Date().toISOString()
              });
            
            hideLoading();
            showSuccess('订单已取消');
            
            // 更新本地数据
            this.setData({
              statusText: '已取消',
              statusColor: '#999999'
            });
            
            // 记录日志
            this.addOrderLog('取消订单');
            
          } catch (err) {
            hideLoading();
            console.error('取消订单失败', err);
            showError('取消失败，请重试');
          }
        }
      }
    });
  },

  // 确认收货
  handleConfirmReceipt() {
    wx.showModal({
      title: '确认收货',
      content: '确认已收到商品？确认后无法撤销。',
      confirmText: '确认收货',
      cancelText: '取消',
      success: async (res) => {
        if (res.confirm) {
          try {
            showLoading('处理中...');
            
            const db = cloudbase.getDatabase();
            await db.collection('orders')
              .doc(this.data.orderId)
              .update({
                status: 3,
                updateTIme: new Date().toISOString()
              });
            
            hideLoading();
            showSuccess('已确认收货');
            
            // 更新本地数据
            this.setData({
              statusText: '已完成',
              statusColor: '#4CAF50'
            });
            
            // 记录日志
            this.addOrderLog('确认收货');
            
          } catch (err) {
            hideLoading();
            console.error('确认收货失败', err);
            showError('操作失败，请重试');
          }
        }
      }
    });
  },

  // 查看物流
  handleViewLogistics() {
    const { logisticsInfo } = this.data;
    if (logisticsInfo && logisticsInfo.trackingUrl) {
      wx.navigateTo({
        url: `/pages/logistics/logistics?orderId=${this.data.orderId}`
      });
    } else {
      wx.showToast({
        title: '暂无物流信息',
        icon: 'none'
      });
    }
  },

  // 重新购买
  handleBuyAgain() {
    const { productList } = this.data;
    if (productList && productList.length > 0) {
      const goodsId = productList[0].goodsId;
      wx.navigateTo({
        url: `/pages/goods/goods-detail?id=${goodsId}`
      });
    }
  },

  // 添加订单日志
  async addOrderLog(action) {
    try {
      const db = cloudbase.getDatabase();
      await db.collection('order_logs').add({
        orderId: this.data.orderId,
        action: action,
        createTime: new Date().toISOString(),
        openid: app.globalData.openid || ''
      });
    } catch (err) {
      console.error('添加订单日志失败', err);
    }
  },

  // 联系卖家
  handleContactSeller() {
    wx.showModal({
      title: '联系卖家',
      content: '是否拨打商家电话？',
      confirmText: '拨打',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.makePhoneCall({
            phoneNumber: '138-0000-0000'
          });
        }
      }
    });
  },

  // 申请售后
  handleApplyAfterSale() {
    wx.showModal({
      title: '申请售后',
      content: '请选择售后类型',
      confirmText: '申请退款',
      cancelText: '申请换货',
      success: (res) => {
        if (res.confirm) {
          // 跳转到售后页面（需要创建）
          wx.showToast({
            title: '跳转到售后页面',
            icon: 'none'
          });
        } else {
          wx.showToast({
            title: '跳转到售后页面',
            icon: 'none'
          });
        }
      }
    });
  }
});
