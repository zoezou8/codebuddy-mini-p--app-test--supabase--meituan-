// pages/database/database.js
Page({
  data: {
    dataList: [],
    inputValue: '',
    isLoading: false
  },

  onLoad() {
    this.loadData();
  },

  // 加载数据
  async loadData() {
    try {
      this.setData({ isLoading: true });
      const db = wx.cloud.database();
      const res = await db.collection('test').get();
      
      this.setData({
        dataList: res.data,
        isLoading: false
      });
      
      console.log('数据加载成功', res.data);
    } catch (err) {
      console.error('数据加载失败', err);
      this.setData({ isLoading: false });
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // 输入框变化
  onInputChange(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },

  // 添加数据
  async addData() {
    if (!this.data.inputValue.trim()) {
      wx.showToast({
        title: '请输入内容',
        icon: 'none'
      });
      return;
    }

    try {
      const db = wx.cloud.database();
      const res = await db.collection('test').add({
        data: {
          content: this.data.inputValue,
          createTime: new Date(),
          _openid: '{openid}'
        }
      });
      
      console.log('数据添加成功', res);
      wx.showToast({
        title: '添加成功',
        icon: 'success'
      });
      
      this.setData({ inputValue: '' });
      this.loadData();
    } catch (err) {
      console.error('数据添加失败', err);
      wx.showToast({
        title: '添加失败',
        icon: 'none'
      });
    }
  },

  // 删除数据
  async deleteItem(e) {
    const { id } = e.currentTarget.dataset;
    
    try {
      const db = wx.cloud.database();
      await db.collection('test').doc(id).remove();
      
      console.log('数据删除成功');
      wx.showToast({
        title: '删除成功',
        icon: 'success'
      });
      
      this.loadData();
    } catch (err) {
      console.error('数据删除失败', err);
      wx.showToast({
        title: '删除失败',
        icon: 'none'
      });
    }
  }
});
