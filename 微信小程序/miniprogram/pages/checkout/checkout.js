// pages/checkout/checkout.js
const app = getApp()
const cartService = require('../../services/cartService')

Page({
  data: {
    // 地址信息
    address: null,
    // 商品列表
    cartItems: [],
    // 费用明细
    feeDetails: {
      goodsTotal: 0,      // 商品小计
      deliveryFee: 6,       // 配送费
      packingFee: 2,        // 包装费
      couponDiscount: 0,     // 优惠券优惠
      totalAmount: 0        // 应付总额
    },
    // 支付方式
    paymentMethods: [
      { id: 1, name: '微信支付', icon: 'wechat' },
      { id: 2, name: '在线支付', icon: 'online' }
    ],
    selectedPaymentMethod: 1,
    // 备注
    remark: '',
    // 加载状态
    loading: false,
    // 优惠券列表
    coupons: [],
    selectedCoupon: null
  },

  onLoad(options) {
    this.loadCartItems()
    this.loadUserAddress()
    this.loadCoupons()
    this.calculateFee()
  },

  onShow() {
    this.loadCartItems()
    this.calculateFee()
  },

  // 加载购物车商品
  async loadCartItems() {
    try {
      const items = await cartService.getCartItems()
      // 过滤选中的商品
      const selectedItems = items.filter(item => item.selected)
      this.setData({
        cartItems: selectedItems
      })
      this.calculateFee()
    } catch (error) {
      console.error('加载购物车失败:', error)
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      })
    }
  },

  // 加载用户默认地址
  async loadUserAddress() {
    try {
      // 从本地缓存读取
      const defaultAddress = wx.getStorageSync('defaultAddress')
      if (defaultAddress) {
        this.setData({ address: defaultAddress })
      } else {
        // 如果没有默认地址，显示添加地址
        this.setData({ address: null })
      }
    } catch (error) {
      console.error('加载地址失败:', error)
    }
  },

  // 加载优惠券列表
  async loadCoupons() {
    try {
      // 模拟优惠券数据
      const coupons = [
        { id: 1, name: '满50减5', discount: 5, condition: 50 },
        { id: 2, name: '新人专享券', discount: 10, condition: 0 },
        { id: 3, name: '满100减15', discount: 15, condition: 100 }
      ]
      this.setData({ coupons })
    } catch (error) {
      console.error('加载优惠券失败:', error)
    }
  },

  // 计算费用
  calculateFee() {
    const { cartItems, feeDetails, selectedCoupon } = this.data

    // 商品小计
    const goodsTotal = cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity)
    }, 0)

    // 计算优惠
    let couponDiscount = 0
    if (selectedCoupon) {
      if (goodsTotal >= selectedCoupon.condition) {
        couponDiscount = selectedCoupon.discount
      }
    }

    // 计算总额
    const totalAmount = goodsTotal + feeDetails.deliveryFee + feeDetails.packingFee - couponDiscount

    this.setData({
      'feeDetails.goodsTotal': goodsTotal,
      'feeDetails.couponDiscount': couponDiscount,
      'feeDetails.totalAmount': totalAmount
    })
  },

  // 选择地址
  selectAddress() {
    wx.navigateTo({
      url: '/pages/address/address'
    })
  },

  // 选择支付方式
  selectPaymentMethod(e) {
    const methodId = e.currentTarget.dataset.id
    this.setData({
      selectedPaymentMethod: methodId
    })
  },

  // 选择优惠券
  selectCoupon(e) {
    const couponId = e.currentTarget.dataset.id
    const coupon = this.data.coupons.find(c => c.id === couponId)
    this.setData({
      selectedCoupon: coupon
    })
    this.calculateFee()
  },

  // 备注输入
  onRemarkInput(e) {
    this.setData({
      remark: e.detail.value
    })
  },

  // 提交订单
  async submitOrder() {
    const { address, cartItems, feeDetails, selectedPaymentMethod, remark } = this.data

    // 验证地址
    if (!address) {
      wx.showToast({
        title: '请选择收货地址',
        icon: 'none'
      })
      return
    }

    // 验证商品
    if (cartItems.length === 0) {
      wx.showToast({
        title: '购物车为空',
        icon: 'none'
      })
      return
    }

    // 显示加载状态
    this.setData({ loading: true })

    try {
      // 调用云函数创建订单
      const result = await wx.cloud.callFunction({
        name: 'createOrder',
        data: {
          items: cartItems,
          address: address,
          feeDetails: feeDetails,
          paymentMethod: selectedPaymentMethod,
          remark: remark,
          totalAmount: feeDetails.totalAmount
        }
      })

      console.log('订单创建成功:', result)

      // 清空购物车
      await cartService.clearCart()

      wx.showToast({
        title: '下单成功',
        icon: 'success'
      })

      // 跳转到订单详情
      setTimeout(() => {
        wx.redirectTo({
          url: `/pages/order/order-detail?id=${result.result.orderId}`
        })
      }, 1500)

    } catch (error) {
      console.error('下单失败:', error)
      wx.showToast({
        title: '下单失败，请重试',
        icon: 'none'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  // 返回购物车
  goBack() {
    wx.navigateBack()
  }
})
