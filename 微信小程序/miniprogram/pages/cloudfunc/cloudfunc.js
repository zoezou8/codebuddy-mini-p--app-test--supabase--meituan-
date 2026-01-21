// pages/cloudfunc/cloudfunc.js
Page({
  data: {
    functionResult: '',
    isOpenidLoaded: false,
    openid: '',
    isLoading: false
  },

  onLoad() {
    this.getOpenid();
  },

  // 调用云函数获取 openid
  async getOpenid() {
    try {
      this.setData({ isLoading: true });
      const res = await wx.cloud.callFunction({
        name: 'login',
        data: {}
      });
      
      this.setData({
        openid: res.result.openid,
        isOpenidLoaded: true,
        isLoading: false
      });
      
      console.log('获取 openid 成功', res.result.openid);
    } catch (err) {
      console.error('获取 openid 失败', err);
      this.setData({ isLoading: false });
      wx.showToast({
        title: '获取失败',
        icon: 'none'
      });
    }
  },

  // 调用示例云函数
  async callExampleFunction() {
    try {
      this.setData({ isLoading: true });
      const res = await wx.cloud.callFunction({
        name: 'example',
        data: {
          message: 'Hello CloudBase!'
        }
      });
      
      this.setData({
        functionResult: JSON.stringify(res.result, null, 2),
        isLoading: false
      });
      
      console.log('云函数调用成功', res.result);
      wx.showToast({
        title: '调用成功',
        icon: 'success'
      });
    } catch (err) {
      console.error('云函数调用失败', err);
      this.setData({ isLoading: false });
      wx.showToast({
        title: '调用失败',
        icon: 'none'
      });
    }
  },

  // 刷新 openid
  refreshOpenid() {
    this.getOpenid();
  }
});
