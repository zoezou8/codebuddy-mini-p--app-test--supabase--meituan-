// cart-bar.js - 购物车底部结算栏组件（美团风格）
const cartService = require('../../services/cartService.js');

Component({
  properties: {
    // 选中商品数量
    selectedCount: {
      type: Number,
      value: 0,
      observer(newVal, oldVal) {
        this.setData({ selectedCount: newVal });
      }
    },
    
    // 选中商品总价
    totalPrice: {
      type: Number,
      value: 0,
      observer(newVal, oldVal) {
        this.setData({ totalPrice: newVal });
      }
    },
    
    // 是否全选
    selectAll: {
      type: Boolean,
      value: false,
      observer(newVal, oldVal) {
        this.setData({ selectAll: newVal });
      }
    }
  },
  
  methods: {
    // 切换全选
    onToggleSelectAll() {
      this.triggerEvent('toggle', this.data.selectAll);
    },
    
    // 点击结算
    onCheckout() {
      if (this.data.selectedCount === 0) {
        wx.showToast({
          title: '请选择商品',
          icon: 'none',
          duration: 2000
        });
        return;
      }
      
      // 获取选中商品
      const selectedItems = cartService.getSelectedItems();
      const totalPrice = cartService.calculateSelectedTotal().totalMoney;
      
      // 跳转到结算页面
      wx.navigateTo({
        url: '/pages/checkout/checkout',
        success: () => {
          // 将数据传递给结算页面
          const pages = getCurrentPages();
          const currentPage = pages[pages.length - 1];
          if (currentPage && currentPage.setData) {
            currentPage.setData({
              cartData: selectedItems,
              totalPrice: totalPrice.toFixed(2)
            });
          }
        }
      });
    }
  }
});
