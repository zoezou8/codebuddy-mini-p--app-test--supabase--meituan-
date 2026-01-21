// pages/index/index.js
const app = getApp()
const db = wx.cloud.database()

Page({
  data: {
    // 轮播图
    banners: [
      { id: 1, image: 'https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=format&fit=crop&w=750&h=400' },
      { id: 2, image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=format&fit=crop&w=750&h=400' },
      { id: 3, image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=format&fit=crop&w=750&h=400' }
    ],
    // 分类导航 - 删除"全部"
    categories: [
      { id: 1, name: '食品' },
      { id: 2, name: '饮料' },
      { id: 3, name: '生鲜' },
      { id: 4, name: '零食' },
      { id: 5, name: '日用' },
      { id: 6, name: '个护' },
      { id: 7, name: '家居' }
    ],
    selectedCategoryId: 1, // 默认选中食品
    // 特惠商品
    specialOffers: [],
    hasMore: true,
    page: 1,
    pageSize: 6
  },

  onLoad() {
    this.loadSpecialOffers()
  },

  onShow() {
    this.updateCartCount()
  },

  // 点击搜索
  onSearchTap() {
    wx.navigateTo({
      url: '/pages/goods/goods'
    })
  },

  // 点击分类 - 跳转到商品页
  onCategoryTap(e) {
    const id = e.currentTarget.dataset.id
    const category = this.data.categories.find(c => c.id === id)
    if (category) {
      this.setData({
        selectedCategoryId: id
      })
      // 使用全局变量传递categoryId（因为switchTab不能传参数）
      app.globalData.selectedCategoryId = id
      wx.switchTab({
        url: '/pages/goods/goods'
      })
    }
  },

  // 点击商品
  onGoodsTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/goods/goods-detail?id=${id}`
    })
  },

  // 更多特惠商品
  onMoreSpecialOffer() {
    wx.navigateTo({
      url: '/pages/goods/goods?category=offer'
    })
  },

  // 立即购买
  onBuyNow(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/goods/goods-detail?id=${id}`
    })
  },

  // 加载特惠商品
  async loadSpecialOffers() {
    try {
      wx.showLoading({ title: '加载中...' })

      // 从数据库加载特惠商品
      const res = await db.collection('goods')
        .where({
          status: 1,
          isSpecialOffer: true
        })
        .orderBy('sales', 'desc')
        .skip((this.data.page - 1) * this.data.pageSize)
        .limit(this.data.pageSize)
        .get()

      const goods = res.data.map(item => ({
        id: item._id,
        name: item.name,
        image: item.images[0] || '',
        monthlySales: item.sales || 0,
        originalPrice: item.originalPrice || item.price,
        salePrice: item.price,
        discountAmount: item.originalPrice ? (item.originalPrice - item.price).toFixed(1) : 0
      }))

      const newGoods = this.data.page === 1 ? goods : this.data.specialOffers.concat(goods)

      this.setData({
        specialOffers: newGoods,
        hasMore: goods.length === this.data.pageSize
      })

      wx.hideLoading()

    } catch (error) {
      wx.hideLoading()
      console.error('加载特惠商品失败:', error)

      // 使用模拟数据
      const mockGoods = this.getMockSpecialOffers(this.data.page)
      this.setData({
        specialOffers: this.data.page === 1 ? mockGoods : this.data.specialOffers.concat(mockGoods),
        hasMore: mockGoods.length === this.data.pageSize
      })
    }
  },

  // 获取模拟特惠商品数据
  getMockSpecialOffers(page) {
    const allGoods = [
      {
        id: 1,
        name: '进口零食大礼包',
        monthlySales: 9999,
        originalPrice: 59.9,
        salePrice: 29.9,
        discountAmount: 30.0,
        image: 'https://images.pexels.com/photos/6671778/pexels-photo-6671778.jpeg?auto=format&fit=crop&w=400&h=400'
      },
      {
        id: 2,
        name: '精选水果礼盒',
        monthlySales: 8888,
        originalPrice: 89.9,
        salePrice: 49.9,
        discountAmount: 40.0,
        image: 'https://images.pexels.com/photos/45908/blueberry-fruit-blue-45908.jpeg?auto=format&fit=crop&w=400&h=400'
      },
      {
        id: 3,
        name: '有机蔬菜组合',
        monthlySales: 7777,
        originalPrice: 69.9,
        salePrice: 39.9,
        discountAmount: 30.0,
        image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=format&fit=crop&w=400&h=400'
      },
      {
        id: 4,
        name: '精选坚果礼盒',
        monthlySales: 6666,
        originalPrice: 99.9,
        salePrice: 59.9,
        discountAmount: 40.0,
        image: 'https://images.pexels.com/photos/1293120/pexels-photo-1293120.jpeg?auto=format&fit=crop&w=400&h=400'
      },
      {
        id: 5,
        name: '进口牛奶组合',
        monthlySales: 5555,
        originalPrice: 89.9,
        salePrice: 69.9,
        discountAmount: 20.0,
        image: 'https://images.pexels.com/photos/36295/pexels-photo-36295.jpeg?auto=format&fit=crop&w=400&h=400'
      },
      {
        id: 6,
        name: '精美甜点组合',
        monthlySales: 4444,
        originalPrice: 75.9,
        salePrice: 45.9,
        discountAmount: 30.0,
        image: 'https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=format&fit=crop&w=400&h=400'
      }
    ]

    const start = (page - 1) * this.data.pageSize
    const end = start + this.data.pageSize
    return allGoods.slice(start, end)
  },

  // 加载更多
  loadMore() {
    if (!this.data.hasMore) return

    this.setData({
      page: this.data.page + 1
    })
    this.loadSpecialOffers()
  },

  // 更新购物车数量
  updateCartCount() {
    try {
      const cart = wx.getStorageSync('cart') || []
      const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

      if (typeof this.getTabBar === 'function' && this.getTabBar()) {
        this.getTabBar().setData({ cartCount })
      }
    } catch (error) {
      console.error('更新购物车数量失败:', error)
    }
  },

  onUnload() {
    // 清理工作
  }
})
