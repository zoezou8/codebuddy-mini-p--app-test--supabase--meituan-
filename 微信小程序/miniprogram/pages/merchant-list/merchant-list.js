// merchant-list.js - 通用商家列表页面逻辑
const cloudbase = require('../../utils/cloudbase.js');
const { showLoading, hideLoading, showError, showSuccess } = require('../../utils/util.js');

Page({
  data: {
    // 分类信息
    categoryId: '',
    categoryName: '',

    // 定位信息
    location: {
      latitude: 0,
      longitude: 0,
      address: '正在获取定位...'
    },
    isRefreshing: false,

    // 商家数据
    merchantList: [],
    page: 1,
    pageSize: 20,
    hasMore: true,
    isLoading: false,

    // 排序方式
    sortType: 'default', // default, sales, distance, rating

    // 筛选标签
    filters: [
      { name: '综合排序', value: 'default', active: true },
      { name: '销量最高', value: 'sales', active: false },
      { name: '距离最近', value: 'distance', active: false },
      { name: '评分最高', value: 'rating', active: false }
    ]
  },

  onLoad(options) {
    const { categoryId, categoryName } = options;

    // 设置页面标题
    wx.setNavigationBarTitle({
      title: categoryName || '商家列表'
    });

    this.setData({
      categoryId,
      categoryName: categoryName || '商家'
    });

    // 获取定位
    this.getLocation();
    // 加载商家列表
    this.loadMerchants();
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
        this.setData({
          'location.address': '定位失败，点击重试'
        });
        wx.showToast({
          title: '定位失败',
          icon: 'none'
        });
      }
    });
  },

  // 逆地理编码
  getAddress(latitude, longitude) {
    // 使用腾讯地图逆地理编码API
    wx.request({
      url: 'https://apis.map.qq.com/ws/geocoder/v1/',
      data: {
        location: `${latitude},${longitude}`,
        key: '您的腾讯地图API密钥', // 需要替换为实际的API密钥
        get_poi: 1
      },
      success: (res) => {
        if (res.data.status === 0) {
          const address = res.data.result.address;
          this.setData({
            'location.address': address
          });
        }
      },
      fail: (err) => {
        console.error('逆地理编码失败', err);
        // 失败时显示简化的位置信息
        this.setData({
          'location.address': `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
        });
      }
    });
  },

  // 选择位置
  chooseLocation() {
    wx.chooseLocation({
      success: (res) => {
        this.setData({
          'location.latitude': res.latitude,
          'location.longitude': res.longitude,
          'location.address': res.address || res.name
        });
        // 重新加载商家列表
        this.refreshMerchants();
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
      let query = { status: 1, categoryId: this.data.categoryId };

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
        // 距离排序需要在应用层处理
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
    const R = 6371; // 地球半径（千米）
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // 距离（千米）
    return distance * 1000; // 转换为米
  },

  deg2rad(deg) {
    return deg * (Math.PI / 180);
  },

  // 加载模拟商家数据
  loadMockMerchants() {
    // 根据分类名称生成不同的商家数据
    const categoryData = this.getCategoryData();
    const mockMerchants = [];

    for (let i = 0; i < 6; i++) {
      mockMerchants.push({
        id: `${this.data.categoryId}_${i}`,
        name: categoryData.names[i],
        image: `https://via.placeholder.com/200/FFC300/FFFFFF?text=${i + 1}`,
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

    return categoryMap[this.data.categoryId] || {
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

    // 更新筛选标签状态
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

    // 重新加载
    this.loadMerchants();
  },

  // 点击商家
  onMerchantTap(e) {
    const merchantId = e.currentTarget.dataset.id;
    wx.showToast({
      title: '进入商家详情页',
      icon: 'none'
    });
    // 跳转到商家详情页
    // wx.navigateTo({
    //   url: `/pages/merchant/merchant-detail?id=${merchantId}`
    // });
  },

  // 点击搜索框
  onSearchTap() {
    wx.showToast({
      title: '搜索功能开发中',
      icon: 'none'
    });
  },

  // 刷新商家列表
  refreshMerchants() {
    this.setData({
      merchantList: [],
      page: 1,
      hasMore: true
    });
    this.loadMerchants();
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

  // 分享
  onShareAppMessage() {
    return {
      title: `${this.data.categoryName}商家列表`,
      path: `/pages/merchant-list/merchant-list?categoryId=${this.data.categoryId}&categoryName=${this.data.categoryName}`,
      imageUrl: '/images/share.png'
    };
  }
});
