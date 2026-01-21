// cartService.js - 购物车数据管理服务（美团风格）

/**
 * 购物车商品数据结构
 * @typedef {Object} CartItem
 * @property {string} id - 商品唯一标识
 * @property {string} name - 商品名称
 * @property {number} price - 商品单价
 * @property {string} image - 商品图片
 * @property {number} count - 购买数量
 * @property {boolean} selected - 是否选中
 * @property {string} spec - 规格描述
 * @property {number} [originalPrice] - 原价
 */

class CartService {
  constructor() {
    // 购物车数据
    this.cartList = [];
    this.selectAll = false;
    
    // 监听器列表
    this.listeners = [];
    
    // 初始化
    this.initFromStorage();
  }
  
  // 从存储初始化
  initFromStorage() {
    const stored = wx.getStorageSync('cartList') || '[]';
    try {
      this.cartList = JSON.parse(stored);
      this.updateSelectAll();
      this.notifyListeners();
    } catch (e) {
      console.error('加载购物车数据失败', e);
      this.cartList = [];
    }
  }
  
  // 保存到存储
  saveToStorage() {
    wx.setStorageSync('cartList', JSON.stringify(this.cartList));
  }
  
  // 添加监听器
  addListener(callback) {
    this.listeners.push(callback);
    callback(this.cartList, this.selectAll);
  }
  
  // 移除监听器
  removeListener(callback) {
    this.listeners = this.listeners.filter(listener => listener !== callback);
  }
  
  // 通知所有监听器
  notifyListeners() {
    this.listeners.forEach(callback => {
      callback(this.cartList, this.selectAll);
    });
  }
  
  // 获取购物车列表
  getCartList() {
    return [...this.cartList];
  }
  
  // 添加商品到购物车
  addItem(goods) {
    // 检查是否已存在
    const existingItem = this.cartList.find(item => 
      item.id === goods.id && 
      JSON.stringify(item.spec) === JSON.stringify(goods.spec || {})
    );
    
    if (existingItem) {
      // 已存在，增加数量
      existingItem.count += goods.count || 1;
      wx.showToast({
        title: '购物车已有此商品',
        icon: 'none',
        duration: 2000
      });
    } else {
      // 不存在，添加新商品
      const newItem = {
        id: goods.id,
        name: goods.name,
        price: goods.price,
        image: goods.image,
        count: goods.count || 1,
        selected: true,
        spec: JSON.stringify(goods.spec || {}),
        originalPrice: goods.originalPrice
      };
      this.cartList.unshift(newItem);
    }
    
    this.saveToStorage();
    this.updateSelectAll();
    this.notifyListeners();
  }
  
  // 更新商品数量
  updateCount(id, count) {
    const item = this.cartList.find(item => item.id === id);
    if (!item) return;

    if (count < 1) {
      count = 1;
    } else if (count > 99) {
      count = 99;
    }

    item.count = count;
    this.saveToStorage();
    this.notifyListeners();
  }

  // 删除商品
  removeItem(id) {
    const index = this.cartList.findIndex(item => item.id === id);
    if (index === -1) return;

    this.cartList.splice(index, 1);
    this.updateSelectAll();
    this.saveToStorage();
    this.notifyListeners();
  }

  // 批量删除
  removeItems(ids) {
    this.cartList = this.cartList.filter(item => !ids.includes(item.id));
    this.updateSelectAll();
    this.saveToStorage();
    this.notifyListeners();
  }
  
  // 清空购物车
  clearCart() {
    this.cartList = [];
    this.selectAll = false;
    this.saveToStorage();
    this.notifyListeners();
  }
  
  // 切换商品选中状态
  toggleItemSelect(id) {
    const item = this.cartList.find(item => item.id === id);
    if (!item) return;

    item.selected = !item.selected;
    this.updateSelectAll();
    this.saveToStorage();
    this.notifyListeners();
  }

  // 全选/取消全选
  toggleAllSelect(selectAll) {
    if (selectAll !== undefined) {
      selectAll = !this.selectAll;
    } else {
      selectAll = selectAll;
    }

    this.cartList.forEach(item => {
      item.selected = this.selectAll;
    });

    this.saveToStorage();
    this.notifyListeners();
  }
  
  // 更新全选状态
  updateSelectAll() {
    this.selectAll = this.cartList.length > 0 && this.cartList.every(item => item.selected);
  }
  
  // 计算选中商品总价
  calculateSelectedTotal() {
    const selectedItems = this.cartList.filter(item => item.selected);
    
    if (selectedItems.length === 0) {
      return {
        totalMoney: 0,
        totalCount: 0,
        selectedCount: 0
      };
    }
    
    let totalMoney = 0;
    let totalCount = 0;
    
    selectedItems.forEach(item => {
      totalMoney += item.price * item.count;
      totalCount += item.count;
    });
    
    return {
      totalMoney: parseFloat(totalMoney.toFixed(2)),
      totalCount,
      selectedCount: selectedItems.length
    };
  }
  
  // 计算全部商品总价
  calculateTotal() {
    if (this.cartList.length === 0) {
      return {
        totalMoney: 0,
        totalCount: 0
      };
    }
    
    let totalMoney = 0;
    let totalCount = 0;
    
    this.cartList.forEach(item => {
      totalMoney += item.price * item.count;
      totalCount += item.count;
    });
    
    return {
      totalMoney: parseFloat(totalMoney.toFixed(2)),
      totalCount
    };
  }
  
  // 获取选中商品列表
  getSelectedItems() {
    return this.cartList.filter(item => item.selected);
  }
  
  // 获取选中商品数量
  getSelectedCount() {
    return this.cartList.filter(item => item.selected).length;
  }
  
  // 判断购物车是否为空
  isEmpty() {
    return this.cartList.length === 0;
  }
  
  // 获取购物车总数量
  getTotalCount() {
    return this.cartList.reduce((sum, item) => sum + item.count, 0);
  }
}

// 导出单例实例
const cartService = new CartService();

module.exports = cartService;
