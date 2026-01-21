// cart.js - 购物车主页面（美团风格）
const cartService = require('../../services/cartService.js');
const { showLoading, hideLoading, showError, showConfirm } = require('../../utils/util.js');

Page({
  data: {
    // 购物车列表
    cartList: [],
    
    // 页面状态
    isLoading: false,
    isEmpty: true,
    
    // 编辑模式
    isEditMode: false,
    selectedCount: 0,
    totalPrice: 0
  },
  
  onLoad() {
    this.loadCartData();
    
    // 添加数据监听
    cartService.addListener((cartList, selectAll) => {
      this.setData({
        cartList,
        selectAll
      });
    });
  },
  
  onUnload() {
    // 移除监听器
    cartService.removeListener(() => {
      this.setData({
        cartList
      });
    });
  },
  
  // 加载购物车数据
  loadCartData() {
    const cartList = cartService.getCartList();
    const isEmpty = cartService.isEmpty();
    
    this.setData({
      cartList,
      isEmpty,
      selectedCount: cartService.getSelectedCount(),
      totalPrice: cartService.calculateTotal().totalMoney
    });
    
    wx.setNavigationBarTitle({
      title: `购物车${cartList.length > 0 ? '' : ''}`
    });
  },
  
  // 全选/取消全选
  onToggleSelectAll() {
    const cartList = this.data.cartList;
    const selectAll = !this.data.selectAll;
    
    cartService.toggleAllSelect(selectAll);
    
    this.setData({
      selectAll,
      cartList,
      selectedCount: selectAll ? cartList.length : 0,
      totalPrice: selectAll ? cartService.calculateTotal().totalMoney : 0
    });
  },
  
  // 商品项事件
  onItemSelect(e) {
    const id = e.detail.id;
    cartService.toggleItemSelect(id);
  },
  
  onItemTap(e) {
    const id = e.detail.id;
    wx.navigateTo({
      url: `/pages/goods/goods-detail?id=${id}`
    });
  },
  
  // 数量事件
  onItemDecrease(e) {
    const { id, count } = e.detail;
    cartService.updateCount(id, count);
  },
  
  onItemIncrease(e) {
    const { id, count } = e.detail;
    cartService.updateCount(id, count);
  },
  
  // 删除单个商品
  onItemDelete(e) {
    const id = e.detail.id;
    
    showConfirm(
      '确定删除该商品？',
      () => {
        cartService.removeItem(id);
      }
    );
  },
  
  // 进入编辑模式
  onEditMode() {
    if (this.data.cartList.length === 0) {
      showError('购物车为空');
      return;
    }
    
    this.setData({ isEditMode: !this.data.isEditMode });
  },
  
  // 批量删除选中商品
  onDeleteSelected() {
    if (this.data.selectedCount === 0) {
      showError('请先选择商品');
      return;
    }
    
    showConfirm(
      `确定删除${this.data.selectedCount}件商品？`,
      () => {
        const selectedItems = cartService.getSelectedItems();
        const ids = selectedItems.map(item => item.id);
        cartService.removeItems(ids);
      }
    );
  },
  
  // 清空购物车
  onClearCart() {
    if (this.data.cartList.length === 0) {
      showError('购物车为空');
      return;
    }
    
    showConfirm(
      '确定清空购物车？',
      () => {
        cartService.clearCart();
        this.onBack();
      }
    );
  },
  
  // 继续购物
  onContinueShopping() {
    wx.switchTab({
      url: '/pages/goods/goods'
    });
  },
  
  // 返回
  onBack() {
    wx.navigateBack({
      delta: 1
    });
  }
});
