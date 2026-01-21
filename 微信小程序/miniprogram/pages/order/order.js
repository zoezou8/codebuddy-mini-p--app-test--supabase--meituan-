// pages/order/order.js
const cloudbase = require('../../utils/cloudbase.js');
const { formatTime } = require('../../utils/util.js');

Page({
  data: {
    orderList: [],
    activeTab: 0,
    isLoading: false,
    page: 1,
    pageSize: 10,
    hasMore: true
  },

  onLoad() {
    this.loadOrders();
  },

  onShow() {
    // 每次显示页面时重新加载
    if (this.data.orderList.length > 0) {
      this.loadOrders();
    }
  },

  // 切换标签
  onTabChange(e) {
    const index = e.detail;
    this.setData({
      activeTab: index,
      orderList: [],
      page: 1,
      hasMore: true
    });
    this.loadOrders();
  },

  // 加载订单列表
  async loadOrders() {
    if (this.data.isLoading || !this.data.hasMore) return;
    
    try {
      this.setData({ isLoading: true });
      const db = cloudbase.getDatabase();
      const skip = (this.data.page - 1) * this.data.pageSize;
      
      let query = db.collection('orders');
      
      // 根据标签筛选
      if (this.data.activeTab === 0) {
        // 全部订单
      } else if (this.data.activeTab === 1) {
        // 待付款
        query = query.where({ status: 0 });
      } else if (this.data.activeTab === 2) {
        // 待发货
        query = query.where({ status: 1 });
      } else if (this.data.activeTab === 3) {
        // 待收货
        query = query.where({ status: 2 });
      } else if (this.data.activeTab === 4) {
        // 已完成
        query = query.where({ status: 3 });
      }
      
      const res = await query
        .orderBy('createTime', 'desc')
        .skip(skip)
        .limit(this.data.pageSize)
        .get();
      
      const orders = res.data || [];
      // 格式化时间
      orders.forEach(order => {
        order.formatTime = formatTime(new Date(order.createTime));
        order.statusText = this.getStatusText(order.status);
      });
      
      this.setData({
        orderList: this.data.page === 1 ? orders : [...this.data.orderList, ...orders],
        page: this.data.page + 1,
        hasMore: orders.length >= this.data.pageSize,
        isLoading: false
      });
      
    } catch (err) {
      console.error('加载订单失败', err);
      this.setData({ isLoading: false });
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // 获取状态文本
  getStatusText(status) {
    const statusMap = {
      0: '待付款',
      1: '已付款',
      2: '已发货',
      3: '已收货',
      4: '已退款',
      5: '已取消'
    };
    return statusMap[status] || '未知';
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      orderList: [],
      page: 1,
      hasMore: true
    });
    this.loadOrders();
    wx.stopPullDownRefresh();
  },

  // 上拉加载更多
  onReachBottom() {
    if (this.data.hasMore && !this.data.isLoading) {
      this.loadOrders();
    }
  },

  // 查看订单详情
  goToDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/order/order-detail?id=${id}`
    });
  }
});
