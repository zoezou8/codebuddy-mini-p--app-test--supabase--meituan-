// food.js - 食品商家列表页面逻辑
const cloudbase = require('../../utils/cloudbase.js');
const { showLoading, hideLoading, showError, showSuccess } = require('../../utils/util.js');

Page({
  data: {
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
      let query = { status: 1, category: 'food' };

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
    const mockMerchants = [
      {
        id: '1',
        name: '美团外卖·黄焖鸡米饭',
        image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=format&fit=crop&w=400&h=300',
        rating: 4.8,
        monthlySales: 12580,
        avgPrice: 25,
        distance: '1.2km',
        deliveryTime: '30分钟',
        isBrand: true,
        isCollect: true,
        isFastDelivery: true,
        hasDiscount: true,
        latitude: 39.9042,
        longitude: 116.4074
      },
      {
        id: '2',
        name: '老乡鸡·中式快餐',
        image: 'https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=format&fit=crop&w=400&h=300',
        rating: 4.9,
        monthlySales: 15630,
        avgPrice: 28,
        distance: '0.8km',
        deliveryTime: '25分钟',
        isBrand: true,
        isCollect: true,
        isFastDelivery: true,
        hasDiscount: false,
        latitude: 39.9142,
        longitude: 116.4174
      },
      {
        id: '3',
        name: '兰州拉面王',
        image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=format&fit=crop&w=400&h=300',
        rating: 4.7,
        monthlySales: 8960,
        avgPrice: 22,
        distance: '1.5km',
        deliveryTime: '35分钟',
        isBrand: false,
        isCollect: true,
        isFastDelivery: false,
        hasDiscount: true,
        latitude: 39.8942,
        longitude: 116.3974
      },
      {
        id: '4',
        name: '麻辣香锅·小火锅',
        image: 'https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg?auto=format&fit=crop&w=400&h=300',
        rating: 4.6,
        monthlySales: 7520,
        avgPrice: 35,
        distance: '2.1km',
        deliveryTime: '40分钟',
        isBrand: false,
        isCollect: false,
        isFastDelivery: true,
        hasDiscount: true,
        latitude: 39.8842,
        longitude: 116.3874
      },
      {
        id: '5',
        name: '必胜客·披萨',
        image: 'https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=format&fit=crop&w=400&h=300',
        rating: 4.8,
        monthlySales: 18240,
        avgPrice: 45,
        distance: '0.6km',
        deliveryTime: '20分钟',
        isBrand: true,
        isCollect: true,
        isFastDelivery: true,
        hasDiscount: false,
        latitude: 39.9242,
        longitude: 116.4274
      },
      {
        id: '6',
        name: '老北京炸酱面',
        image: 'https://images.pexels.com/photos/1251198/pexels-photo-1251198.jpeg?auto=format&fit=crop&w=400&h=300',
        rating: 4.5,
        monthlySales: 6380,
        avgPrice: 18,
        distance: '1.8km',
        deliveryTime: '38分钟',
        isBrand: false,
        isCollect: false,
        isFastDelivery: false,
        hasDiscount: true,
        latitude: 39.8742,
        longitude: 116.3774
      }
    ];

    this.setData({
      merchantList: mockMerchants,
      hasMore: false,
      isLoading: false
    });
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
      title: '美食商家列表',
      path: '/pages/food/food',
      imageUrl: '/images/share.png'
    };
  }
});
