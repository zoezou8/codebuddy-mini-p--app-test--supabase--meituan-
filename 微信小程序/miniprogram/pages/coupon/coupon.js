// pages/coupon/coupon.js
const app = getApp()
const db = wx.cloud.database()

Page({
  data: {
    activeTab: 0, // 0:可用, 1:已使用, 2:已过期
    couponList: [],
    isLoading: false,
    hasMore: true,
    page: 1,
    pageSize: 10
  },

  onLoad() {
    this.loadCoupons()
  },

  // Tab切换
  onTabChange(e) {
    const tab = parseInt(e.currentTarget.dataset.tab)
    this.setData({
      activeTab: tab,
      page: 1,
      couponList: [],
      hasMore: true
    })
    this.loadCoupons()
  },

  // 加载优惠券
  async loadCoupons() {
    if (this.data.isLoading) return

    try {
      this.setData({ isLoading: true })

      // 模拟数据
      const mockCoupons = this.getMockCoupons(this.data.activeTab, this.data.page)

      const newCoupons = this.data.page === 1
        ? mockCoupons
        : this.data.couponList.concat(mockCoupons)

      this.setData({
        couponList: newCoupons,
        hasMore: mockCoupons.length === this.data.pageSize,
        isLoading: false
      })

    } catch (error) {
      console.error('加载优惠券失败:', error)
      this.setData({ isLoading: false })
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      })
    }
  },

  // 获取模拟优惠券数据
  getMockCoupons(status, page) {
    const allCoupons = {
      0: [ // 可用
        {
          id: 1,
          name: '新人专享券',
          amount: 10,
          condition: '满50元可用',
          time: '2026.01.13 - 2026.01.20',
          status: 0,
          statusText: '使用中',
          btnText: '立即使用'
        },
        {
          id: 2,
          name: '满减优惠券',
          amount: 20,
          condition: '满100元可用',
          time: '2026.01.13 - 2026.01.25',
          status: 0,
          statusText: '使用中',
          btnText: '立即使用'
        },
        {
          id: 3,
          name: '无门槛红包',
          amount: 5,
          condition: '无门槛',
          time: '2026.01.13 - 2026.01.30',
          status: 0,
          statusText: '使用中',
          btnText: '立即使用'
        },
        {
          id: 4,
          name: '满减优惠券',
          amount: 15,
          condition: '满80元可用',
          time: '2026.01.13 - 2026.01.28',
          status: 0,
          statusText: '使用中',
          btnText: '立即使用'
        },
        {
          id: 5,
          name: '新人专享券',
          amount: 10,
          condition: '满50元可用',
          time: '2026.01.13 - 2026.01.20',
          status: 0,
          statusText: '使用中',
          btnText: '立即使用'
        }
      ],
      1: [ // 已使用
        {
          id: 101,
          name: '满减优惠券',
          amount: 20,
          condition: '满100元可用',
          time: '2026.01.01 - 2026.01.10',
          status: 1,
          statusText: '已使用',
          btnText: '已使用'
        },
        {
          id: 102,
          name: '无门槛红包',
          amount: 5,
          condition: '无门槛',
          time: '2026.01.02 - 2026.01.12',
          status: 1,
          statusText: '已使用',
          btnText: '已使用'
        }
      ],
      2: [ // 已过期
        {
          id: 201,
          name: '限时优惠券',
          amount: 30,
          condition: '满150元可用',
          time: '2025.12.01 - 2025.12.31',
          status: 2,
          statusText: '已过期',
          btnText: '已过期'
        },
        {
          id: 202,
          name: '满减优惠券',
          amount: 15,
          condition: '满80元可用',
          time: '2025.12.15 - 2025.12.31',
          status: 2,
          statusText: '已过期',
          btnText: '已过期'
        }
      ]
    }

    const coupons = allCoupons[status] || []
    const start = (page - 1) * this.data.pageSize
    const end = start + this.data.pageSize
    return coupons.slice(start, end)
  },

  // 点击优惠券操作
  onCouponAction(e) {
    const item = e.currentTarget.dataset.item

    if (item.status !== 0) return

    wx.showModal({
      title: '使用优惠券',
      content: `确定使用「${item.name}」吗？`,
      confirmText: '去使用',
      cancelText: '取消',
      success(res) {
        if (res.confirm) {
          // 跳转到商品页面
          wx.switchTab({
            url: '/pages/goods/goods'
          })
        }
      }
    })
  },

  // 加载更多
  loadMore() {
    if (!this.data.hasMore || this.data.isLoading) return

    this.setData({
      page: this.data.page + 1
    })
    this.loadCoupons()
  },

  // 跳转领券中心
  goToCouponCenter() {
    wx.showToast({
      title: '开发中...',
      icon: 'none'
    })
  }
})
