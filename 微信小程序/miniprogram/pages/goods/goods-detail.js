// goods-detail.js - 商品详情页
const cloudbase = require('../../utils/cloudbase.js');
const { showLoading, hideLoading, showError, showSuccess } = require('../../utils/util.js');

Page({
  data: {
    goodsId: '',
    goods: null,

    // 商品图片列表
    imageList: [],

    // 推荐商品
    recommendGoods: [],

    // 购物车数量
    cartCount: 0,

    // 弹窗状态
    showCartModal: false,

    // 规格选择
    specList: [],
    selectedSpec: '',

    // 数量
    quantity: 1,
    totalPrice: '0.00',

    // 页面状态
    isLoading: false
  },

  onLoad(options) {
    if (options.id) {
      this.setData({ goodsId: options.id });
      this.loadGoodsDetail();
    }
  },

  onShow() {
    this.updateCartCount();
  },

  // 加载商品详情
  async loadGoodsDetail() {
    try {
      showLoading('加载中...');

      // 使用模拟数据 - 湖南粉面
      const mockGoods = {
        id: '1',
        name: '湖南粉面·招牌牛肉粉',
        description: '精选湖南优质大米制作的手工米粉，搭配秘制卤牛肉、爽脆萝卜干、香菜、葱花，汤底浓郁，口感Q弹，正宗湖南风味',
        detail: '【配料】手工米粉、卤牛肉、萝卜干、香菜、葱花\n【特色】秘制汤底，口感Q弹，正宗湖南风味\n【规格】单份\n【保质期】24小时内食用最佳',
        price: 28.00,
        originalPrice: 35.00,
        sales: 2580,
        deliveryTime: '约30分钟',
        image: '🍜'  // 占位emoji
      };

      // 商品图片列表（占位）
      const imageList = [
        '🍜',
        '🍜',
        '🍜'
      ];

      // 规格选项
      const specList = [
        { name: '微辣' },
        { name: '中辣' },
        { name: '特辣' }
      ];

      // 推荐商品
      const recommendGoods = [
        {
          id: '2',
          name: '长沙臭豆腐',
          price: 18.00,
          image: '🍢'
        },
        {
          id: '3',
          name: '剁椒鱼头',
          price: 48.00,
          image: '🐟'
        },
        {
          id: '4',
          name: '湘西外婆菜',
          price: 22.00,
          image: '🥬'
        },
        {
          id: '5',
          name: '糖油粑粑',
          price: 12.00,
          image: '🍘'
        }
      ];

      this.setData({
        goods: mockGoods,
        imageList,
        specList,
        recommendGoods,
        quantity: 1,
        totalPrice: mockGoods.price.toFixed(2)
      });

      wx.setNavigationBarTitle({
        title: '商品详情'
      });

      hideLoading();
    } catch (err) {
      hideLoading();
      console.error('加载商品详情失败', err);
      showError('加载失败');
    }
  },

  // 显示购物车弹窗
  onAddToCart() {
    if (!this.data.goods) return;

    this.setData({
      showCartModal: true,
      quantity: 1,
      selectedSpec: '',
      totalPrice: this.data.goods.price.toFixed(2)
    });
  },

  // 隐藏购物车弹窗
  onHideCartModal() {
    this.setData({ showCartModal: false });
  },

  // 选择规格
  onSelectSpec(e) {
    const spec = e.currentTarget.dataset.spec;
    this.setData({
      selectedSpec: spec
    });
  },

  // 数量减少
  onQuantityDecrease() {
    if (this.data.quantity > 1) {
      const newQuantity = this.data.quantity - 1;
      this.setData({
        quantity: newQuantity,
        totalPrice: (this.data.goods.price * newQuantity).toFixed(2)
      });
    }
  },

  // 数量增加
  onQuantityIncrease() {
    if (this.data.quantity < 99) {
      const newQuantity = this.data.quantity + 1;
      this.setData({
        quantity: newQuantity,
        totalPrice: (this.data.goods.price * newQuantity).toFixed(2)
      });
    }
  },

  // 确认加入购物车
  async onConfirmAddToCart() {
    if (!this.data.goods) return;

    try {
      showLoading('添加中...');

      const db = cloudbase.getDatabase();
      const openid = wx.getStorageSync('openid');

      if (!openid) {
        // 先获取 openid
        const loginRes = await wx.cloud.callFunction({
          name: 'login',
          data: {}
        });

        if (loginRes.result && loginRes.result.openid) {
          wx.setStorageSync('openid', loginRes.result.openid);
          this.addToCartDB(db, loginRes.result.openid);
        }
      } else {
        this.addToCartDB(db, openid);
      }
    } catch (err) {
      hideLoading();
      console.error('加入购物车失败', err);
      showError('操作失败');
    }
  },

  // 添加到购物车数据库
  async addToCartDB(db, openid) {
    // 构建商品规格
    const specKey = this.data.selectedSpec || '默认';
    const querySpec = this.data.specList.length > 0 ? this.data.selectedSpec : '';

    // 查询是否已在购物车
    const existingRes = await db.collection('cart')
      .where({
        _openid: openid,
        goodsId: this.data.goodsId,
        specs: querySpec
      })
      .get();

    if (existingRes.data.length > 0) {
      // 已存在，更新数量
      const cartItem = existingRes.data[0];
      await db.collection('cart').doc(cartItem._id).update({
        data: {
          quantity: cartItem.quantity + this.data.quantity,
          updateTime: new Date()
        }
      });
    } else {
      // 不存在，添加新记录
      await db.collection('cart').add({
        data: {
          _openid: openid,
          goodsId: this.data.goodsId,
          goodsName: this.data.goods.name,
          goodsImage: this.data.goods.image,
          price: this.data.goods.price,
          originalPrice: this.data.goods.originalPrice,
          quantity: this.data.quantity,
          specs: querySpec,
          createTime: new Date()
        }
      });
    }

    hideLoading();
    showSuccess('已加入购物车');
    this.setData({ showCartModal: false });
    this.updateCartCount();
  },

  // 联系客服
  onContactService() {
    wx.makePhoneCall({
      phoneNumber: '10086'
    });
  },

  // 收藏商品
  onCollect() {
    showSuccess('已收藏');
  },

  // 跳转到购物车
  onCart() {
    wx.switchTab({
      url: '/pages/cart/cart'
    });
  },

  // 立即购买
  async onBuyNow() {
    if (!this.data.goods) return;

    try {
      showLoading('处理中...');

      const db = cloudbase.getDatabase();
      const openid = wx.getStorageSync('openid');

      // 构建订单数据
      const orderItems = [{
        goodsId: this.data.goodsId,
        goodsName: this.data.goods.name,
        goodsImage: this.data.goods.image,
        price: this.data.goods.price,
        quantity: 1,
        specs: this.data.specList.length > 0 ? this.data.selectedSpec : ''
      }];

      // 计算金额
      const goodsTotal = this.data.goods.price * 1;
      const totalAmount = goodsTotal;

      // 创建订单
      const orderRes = await db.collection('orders').add({
        data: {
          _openid: openid,
          orderNo: 'ORD' + Date.now(),
          status: 0, // 待付款
          totalAmount: totalAmount.toFixed(2),
          goodsAmount: goodsTotal.toFixed(2),
          items: orderItems,
          receiverName: '待确认',
          receiverPhone: '',
          receiverAddress: '',
          remark: '',
          createTime: new Date()
        }
      });

      hideLoading();

      // 跳转到订单详情
      wx.redirectTo({
        url: `/pages/order/order-detail?id=${orderRes._id}`
      });
    } catch (err) {
      hideLoading();
      console.error('立即购买失败', err);
      showError('操作失败');
    }
  },

  // 更新购物车数量
  async updateCartCount() {
    try {
      const db = cloudbase.getDatabase();
      const openid = wx.getStorageSync('openid');

      if (!openid) {
        this.setData({ cartCount: 0 });
        return;
      }

      const res = await db.collection('cart')
        .where({ _openid: openid })
        .count();

      this.setData({ cartCount: res.total });
    } catch (err) {
      console.error('获取购物车数量失败', err);
    }
  },

  // 点击推荐商品
  onRecommendTap(e) {
    const id = e.currentTarget.dataset.id;
    // 跳转到商品详情
    wx.redirectTo({
      url: `/pages/goods/goods-detail?id=${id}`
    });
  },

  // 分享
  onShareAppMessage() {
    if (this.data.goods) {
      return {
        title: this.data.goods.name,
        path: `/pages/goods/goods-detail?id=${this.data.goodsId}`,
        imageUrl: this.data.goods.image
      };
    }
  }
});
