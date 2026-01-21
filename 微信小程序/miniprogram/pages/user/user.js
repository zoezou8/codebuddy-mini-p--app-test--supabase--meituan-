// pages/user/user.js
const app = getApp()

Page({
  data: {
    // 用户信息
    userInfo: {
      avatar: '',
      nickname: '未登录',
      memberLevel: '普通会员',
      balance: 0,
      points: 0,
      coupons: 0,
      orders: 0
    },
    // 订单状态
    orderStatus: [
      { id: 0, name: '全部', icon: '📋', count: 0 },
      { id: 1, name: '待付款', icon: '💰', count: 0 },
      { id: 2, name: '待发货', icon: '📦', count: 0 },
      { id: 3, name: '待收货', icon: '🚚', count: 0 },
      { id: 4, name: '已完成', icon: '✅', count: 0 }
    ],
    selectedOrderStatus: 0,
    // 功能入口
    menuItems: [
      { id: 1, name: '我的订单', icon: '📦', arrow: true, path: '/pages/order/order' },
      { id: 2, name: '收货地址', icon: '📍', arrow: true, path: '/pages/address/address' },
      { id: 3, name: '我的收藏', icon: '⭐', arrow: true, count: 12 },
      { id: 4, name: '优惠券', icon: '🎫', arrow: true, count: 3, isTab: true, path: '/pages/coupon/coupon' },
      { id: 5, name: '联系客服', icon: '💬', arrow: false, action: 'contactService' },
      { id: 6, name: '帮助中心', icon: '❓', arrow: true, path: '/pages/help/help' },
      { id: 7, name: '设置', icon: '⚙️', arrow: true, path: '/pages/settings/settings' }
    ]
  },

  onLoad(options) {
    this.loadUserInfo()
    this.loadOrderCounts()
  },

  onShow() {
    this.loadOrderCounts()
  },

  // 加载用户信息
  async loadUserInfo() {
    try {
      // 从本地缓存读取用户信息
      const cachedUserInfo = wx.getStorageSync('userInfo')
      if (cachedUserInfo) {
        this.setData({
          'userInfo.avatar': cachedUserInfo.avatarUrl || '/images/default-avatar.png',
          'userInfo.nickname': cachedUserInfo.nickName || '微信用户',
          'userInfo.memberLevel': cachedUserInfo.memberLevel || '普通会员'
        })
      } else {
        // 如果没有缓存，使用默认信息
        this.setData({
          'userInfo.avatar': '/images/default-avatar.png',
          'userInfo.nickname': '微信用户'
        })
      }

      // 模拟加载余额和积分
      this.setData({
        'userInfo.balance': 128.50,
        'userInfo.points': 2580,
        'userInfo.coupons': 3
      })

    } catch (error) {
      console.error('加载用户信息失败:', error)
    }
  },

  // 加载订单数量统计
  async loadOrderCounts() {
    try {
      // 模拟订单数量
      const counts = {
        all: 15,
        unpaid: 2,
        unshipped: 3,
        received: 5,
        completed: 5
      }

      this.setData({
        'orderStatus[0].count': counts.all,
        'orderStatus[1].count': counts.unpaid,
        'orderStatus[2].count': counts.unshipped,
        'orderStatus[3].count': counts.received,
        'orderStatus[4].count': counts.completed
      })

      this.setData({
        'userInfo.orders': counts.all
      })

    } catch (error) {
      console.error('加载订单统计失败:', error)
    }
  },

  // 切换订单状态
  selectOrderStatus(e) {
    const status = e.currentTarget.dataset.id
    this.setData({
      selectedOrderStatus: status
    })

    // 跳转到订单页面并传递状态
    wx.navigateTo({
      url: `/pages/order/order?status=${status}`
    })
  },

  // 点击功能菜单
  handleMenuTap(e) {
    const menuItem = e.currentTarget.dataset.item

    if (menuItem.action) {
      // 执行特定操作
      if (menuItem.action === 'contactService') {
        this.contactService()
      }
    } else if (menuItem.path) {
      // 判断是否是Tab页面
      if (menuItem.isTab) {
        // 跳转到Tab页面
        wx.switchTab({
          url: menuItem.path
        })
      } else {
        // 跳转到普通页面
        wx.navigateTo({
          url: menuItem.path
        })
      }
    }
  },

  // 联系客服
  contactService() {
    wx.showModal({
      title: '联系客服',
      content: '客服电话：400-123-4567\n\n工作时间：9:00-21:00',
      confirmText: '拨打',
      cancelText: '取消',
      success(res) {
        if (res.confirm) {
          wx.makePhoneCall({
            phoneNumber: '4001234567'
          })
        }
      }
    })
  },

  // 编辑个人资料
  editProfile() {
    wx.navigateTo({
      url: '/pages/profile/profile'
    })
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出当前账号吗？',
      confirmText: '确定',
      cancelText: '取消',
      success(res) {
        if (res.confirm) {
          // 清除用户信息
          wx.removeStorageSync('userInfo')
          wx.removeStorageSync('token')
          
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          })

          // 重新加载页面
          setTimeout(() => {
            this.onLoad()
          }, 1000)
        }
      }
    })
  }
})
