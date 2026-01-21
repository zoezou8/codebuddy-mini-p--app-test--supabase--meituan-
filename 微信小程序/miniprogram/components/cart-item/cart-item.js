// cart-item.js - 购物车商品项组件（美团风格）
const cartService = require('../../services/cartService.js');

Component({
  properties: {
    // 商品数据
    item: {
      type: Object,
      value: {},
      observer(newVal, oldVal) {
        if (JSON.stringify(newVal) !== JSON.stringify(oldVal)) {
          this.setData({ item: newVal });
        }
      }
    }
  },
  
  data: {
    isSwiping: false
  },
  
  methods: {
    // 选择商品
    onSelect(e) {
      this.triggerEvent('select', this.data.item.id);
    },
    
    // 点击商品信息
    onTap(e) {
      this.triggerEvent('tap', this.data.item.id);
    },
    
    // 数量减少
    onDecrease(e) {
      const disabled = e.currentTarget.dataset.disabled;
      if (disabled) return;
      
      this.triggerEvent('decrease', this.data.item.id);
    },
    
    // 数量增加
    onIncrease(e) {
      const maxed = e.currentTarget.dataset.max;
      if (maxed) return;
      
      this.triggerEvent('increase', this.data.item.id);
    },
    
    // 输入框失焦
    onInputBlur(e) {
      const count = parseInt(e.detail.value) || 1;
      this.triggerEvent('input', {
        id: this.data.item.id,
        count
      });
    },
    
    // 输入框变化
    onInputChange(e) {
      const count = parseInt(e.detail.value) || 1;
      if (count > 99) return;
      
      this.triggerEvent('input', {
        id: this.data.item.id,
        count
      });
    },
    
    // 删除商品
    onDelete(e) {
      this.triggerEvent('delete', this.data.item.id);
    },
    
    // 长按删除
    onLongPress(e) {
      wx.vibrateShort({ type: 'light' });
      
      wx.showModal({
        title: '提示',
        content: `确定删除"${this.data.item.name}"？`,
        confirmText: '删除',
        confirmColor: '#FF4D4F',
        success: (res) => {
          if (res.confirm) {
            this.triggerEvent('delete', this.data.item.id);
          }
        }
      });
    },
    
    // 开始滑动手势
    onTouchStart(e) {
      const touchX = e.touches[0].clientX;
      this.setData({ touchX, isSwiping: true });
    },
    
    // 滑动中
    onTouchMove(e) {
      if (!this.data.isSwiping) return;
      
      const touchX = e.touches[0].clientX;
      const deltaX = touchX - this.data.touchX;
      
      // 只允许向左滑动
      if (deltaX < -50) {
        this.setData({ swipeX: Math.max(deltaX, -120) });
      } else {
        this.setData({ swipeX: 0 });
      }
    },
    
    // 滑动结束
    onTouchEnd() {
      this.setData({ isSwiping: false });
    },
    
    // 重置滑动状态
    resetSwipe() {
      this.setData({ swipeX: 0, isSwiping: false });
    }
  }
});
