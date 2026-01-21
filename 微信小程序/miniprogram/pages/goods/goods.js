// goods.js - 商品标签页（美团风格）
const cloudbase = require('../../utils/cloudbase.js');
const { showLoading, hideLoading, showError, showSuccess } = require('../../utils/util.js');

Page({
  data: {
    // 分类数据
    categories: [],
    selectedCategoryId: '1', // 默认选择食品分类

    // 商家数据
    merchantList: [],
    page: 1,
    pageSize: 20,
    hasMore: true,
    isLoading: false,

    // 定位信息
    location: {
      latitude: 0,
      longitude: 0
    },

    // 排序方式
    sortType: 'default',
    filters: [
      { name: '综合排序', value: 'default', active: true },
      { name: '销量最高', value: 'sales', active: false },
      { name: '距离最近', value: 'distance', active: false },
      { name: '评分最高', value: 'rating', active: false }
    ],

    // 购物车数量
    cartCount: 0
  },

  onLoad(options) {
    // 如果从首页传入了categoryId，则设置选中的分类
    if (options.categoryId) {
      this.setData({
        selectedCategoryId: options.categoryId
      });
    }

    this.loadCategories();
    this.getLocation();
    // 加载商家列表（根据selectedCategoryId）
    this.loadMerchants();
  },

  onShow() {
    // 检查是否有从首页传递的categoryId
    const app = getApp();
    if (app.globalData.selectedCategoryId && app.globalData.selectedCategoryId !== this.data.selectedCategoryId) {
      this.setData({
        selectedCategoryId: app.globalData.selectedCategoryId,
        merchantList: [],
        page: 1,
        hasMore: true
      });
      // 清空全局变量，避免重复使用
      app.globalData.selectedCategoryId = null;
      // 重新加载商家列表
      this.loadMerchants();
    }

    // 页面显示时刷新购物车数量
    this.updateCartCount();
  },

  // 获取定位
  getLocation() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        const { latitude, longitude } = res;
        this.setData({
          'location.latitude': latitude,
          'location.longitude': longitude
        });

        // 逆地理编码获取地址
        this.getAddress(latitude, longitude);
      },
      fail: (err) => {
        console.error('获取定位失败', err);
      }
    });
  },

  // 逆地理编码
  getAddress(latitude, longitude) {
    wx.request({
      url: 'https://apis.map.qq.com/ws/geocoder/v1/',
      data: {
        location: `${latitude},${longitude}`,
        key: '您的腾讯地图API密钥',
        get_poi: 1
      },
      success: (res) => {
        if (res.data.status === 0) {
          // 地址获取成功，重新加载商家列表计算距离
          if (this.data.merchantList.length > 0) {
            this.loadMerchants();
          }
        }
      },
      fail: (err) => {
        console.error('逆地理编码失败', err);
      }
    });
  },

  // 加载商家列表
  async loadMerchants() {
    if (this.data.isLoading) return;

    try {
      this.setData({ isLoading: true });
      const db = cloudbase.getDatabase();

      // 构建查询条件
      let query = { status: 1, categoryId: this.data.selectedCategoryId };

      // 根据排序方式处理
      let orderBy = 'createTime';
      let orderType = 'desc';

      if (this.data.sortType === 'sales') {
        orderBy = 'monthlySales';
        orderType = 'desc';
      } else if (this.data.sortType === 'rating') {
        orderBy = 'rating';
        orderType = 'desc';
      } else if (this.data.sortType === 'distance') {
        orderBy = 'createTime';
        orderType = 'desc';
      }

      const res = await db.collection('merchants')
        .where(query)
        .orderBy(orderBy, orderType)
        .skip((this.data.page - 1) * this.data.pageSize)
        .limit(this.data.pageSize)
        .get();

      let merchants = res.data;

      // 计算距离
      if (this.data.location.latitude && this.data.location.longitude) {
        merchants = merchants.map(merchant => {
          const distance = this.calculateDistance(
            this.data.location.latitude,
            this.data.location.longitude,
            merchant.latitude,
            merchant.longitude
          );
          return {
            ...merchant,
            distance: distance < 1000 ? `${Math.round(distance)}m` : `${(distance / 1000).toFixed(1)}km`
          };
        });

        // 如果是按距离排序，重新排序
        if (this.data.sortType === 'distance') {
          merchants.sort((a, b) => {
            const distA = parseFloat(a.distance);
            const distB = parseFloat(b.distance);
            return distA - distB;
          });
        }
      }

      const hasMore = merchants.length >= this.data.pageSize;

      this.setData({
        merchantList: this.data.page === 1 ? merchants : this.data.merchantList.concat(merchants),
        hasMore,
        isLoading: false
      });
    } catch (err) {
      this.setData({ isLoading: false });
      console.error('加载商家失败', err);
      // 使用模拟数据
      this.loadMockMerchants();
    }
  },

  // 计算距离（Haversine公式）
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance * 1000;
  },

  deg2rad(deg) {
    return deg * (Math.PI / 180);
  },

  // 加载模拟商家数据
  loadMockMerchants() {
    const categoryData = this.getCategoryData();
    const mockMerchants = [];

      const merchantImages = [
        'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=format&fit=crop&w=400&h=300',
        'https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=format&fit=crop&w=400&h=300',
        'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=format&fit=crop&w=400&h=300',
        'https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg?auto=format&fit=crop&w=400&h=300',
        'https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=format&fit=crop&w=400&h=300',
        'https://images.pexels.com/photos/1251198/pexels-photo-1251198.jpeg?auto=format&fit=crop&w=400&h=300'
      ];

    for (let i = 0; i < 6; i++) {
      mockMerchants.push({
        id: `${this.data.selectedCategoryId}_${i}`,
        name: categoryData.names[i],
        image: merchantImages[i],
        rating: (4.5 + Math.random() * 0.5).toFixed(1),
        monthlySales: Math.floor(5000 + Math.random() * 15000),
        avgPrice: Math.floor(15 + Math.random() * 40),
        distance: `${(0.5 + Math.random() * 3).toFixed(1)}km`,
        deliveryTime: `${Math.floor(20 + Math.random() * 30)}分钟`,
        isBrand: Math.random() > 0.5,
        isCollect: Math.random() > 0.4,
        isFastDelivery: Math.random() > 0.3,
        hasDiscount: Math.random() > 0.6,
        latitude: 39.9042 + (Math.random() - 0.5) * 0.1,
        longitude: 116.4074 + (Math.random() - 0.5) * 0.1
      });
    }

    this.setData({
      merchantList: mockMerchants,
      hasMore: false,
      isLoading: false
    });
  },

  // 获取分类数据
  getCategoryData() {
    const categoryMap = {
      '1': {
        names: [
          '美团外卖·黄焖鸡米饭',
          '老乡鸡·中式快餐',
          '兰州拉面王',
          '麻辣香锅·小火锅',
          '必胜客·披萨',
          '老北京炸酱面'
        ]
      },
      '2': {
        names: [
          '喜茶·HEYTEA',
          '奈雪的茶',
          '茶百道',
          '一点点奶茶',
          '蜜雪冰城',
          'CoCo都可'
        ]
      },
      '3': {
        names: [
          '盒马鲜生',
          '永辉超市',
          '百果园',
          '天天果园',
          '鲜丰水果',
          '大润发生鲜'
        ]
      },
      '4': {
        names: [
          '良品铺子',
          '三只松鼠',
          '百草味',
          '来伊份',
          '零食工坊',
          '旺旺专卖店'
        ]
      },
      '5': {
        names: [
          '屈臣氏',
          '名创优品',
          '无印良品',
          '优衣库生活馆',
          'ZARA HOME',
          '宜家家居'
        ]
      },
      '6': {
        names: [
          '丝芙兰',
          '悦诗风吟',
          '自然堂',
          '完美日记',
          '花西子',
          '欧莱雅专柜'
        ]
      },
      '7': {
        names: [
          '宜家家居',
          '红星美凯龙',
          '居然之家',
          '全友家居',
          '顾家家居',
          '尚品宅配'
        ]
      }
    };

    return categoryMap[this.data.selectedCategoryId] || {
      names: [
        '优质商家1',
        '优质商家2',
        '优质商家3',
        '优质商家4',
        '优质商家5',
        '优质商家6'
      ]
    };
  },

  // 切换排序
  onSortChange(e) {
    const sortType = e.currentTarget.dataset.sort;

    const filters = this.data.filters.map(filter => ({
      ...filter,
      active: filter.value === sortType
    }));

    this.setData({
      sortType,
      filters,
      merchantList: [],
      page: 1,
      hasMore: true
    });

    this.loadMerchants();
  },

  // 点击商家 - 跳转到商品详情页
  onMerchantTap(e) {
    const merchantId = e.currentTarget.dataset.id;
    // 跳转到对应的商品详情页
    // 这里使用merchantId作为goodsId，实际项目中应该映射到真实的商品ID
    wx.navigateTo({
      url: `/pages/goods/goods-detail?id=1`  // 湖南粉面的商品ID
    });
  },

  // 加载更多
  onReachBottom() {
    if (this.data.hasMore && !this.data.isLoading) {
      this.setData({
        page: this.data.page + 1
      });
      this.loadMerchants();
    }
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      merchantList: [],
      page: 1,
      hasMore: true
    });
    this.loadMerchants().then(() => {
      wx.stopPullDownRefresh();
    });
  },

  // 加载分类数据
  async loadCategories() {
    try {
      const db = cloudbase.getDatabase();
      const res = await db.collection('categories')
        .where({ status: 1 })
        .orderBy('sort', 'asc')
        .get();

      this.setData({
        categories: res.data
      });
    } catch (err) {
      console.error('加载分类失败', err);
      // 使用模拟数据
      const mockCategories = [
        { id: '1', name: '食品', icon: '' },
        { id: '2', name: '饮料', icon: '' },
        { id: '3', name: '生鲜', icon: '' },
        { id: '4', name: '零食', icon: '' },
        { id: '5', name: '日用', icon: '' },
        { id: '6', name: '个护', icon: '' },
        { id: '7', name: '家居', icon: '' }
      ];

      this.setData({
        categories: mockCategories
      });
    }
  },

  // 切换分类
  onCategoryChange(e) {
    const categoryId = e.currentTarget.dataset.id;

    // 更新选中的分类ID，重新加载商家列表
    this.setData({
      selectedCategoryId: categoryId,
      merchantList: [],
      page: 1,
      hasMore: true
    });

    this.loadMerchants();
  },

  // 点击搜索框
  onSearchTap() {
    wx.showToast({
      title: '搜索功能开发中',
      icon: 'none'
    });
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
      // 使用模拟数据
      this.setData({ cartCount: 3 });
    }
  },

  // 跳转到购物车
  goToCart() {
    wx.switchTab({
      url: '/pages/cart/cart'
    });
  },

  // 分享
  onShareAppMessage() {
    return {
      title: `${this.getCategoryName()}商家`,
      path: '/pages/goods/goods',
      imageUrl: '/images/share.png'
    };
  },

  // 获取分类名称
  getCategoryName() {
    const category = this.data.categories.find(c => c.id === this.data.selectedCategoryId);
    return category ? category.name : '商家';
  }
});
