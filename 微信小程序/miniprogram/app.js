// app.js
App({
  onLaunch() {
    // 初始化 CloudBase
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        // env 参数说明：
        //   env 参数决定接下来小程序发起的云开发调用（wx.cloud.xxx）会去到哪个云环境的资源
        //   请填写云环境 ID，可在云开发控制台查看
        env: 'cloud1-1gcs61tp64834ac3',
        traceUser: true
      });
      
      console.log('CloudBase 初始化成功');
    }

    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || [];
    this.globalData.logs = logs.unshift(Date.now());

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
        console.log('登录成功', res.code);
      }
    });
  },

  globalData: {
    userInfo: null,
    logs: [],
    envId: 'cloud1-1gcs61tp64834ac3',
    selectedCategoryId: null  // 用于从首页传递到商品页的分类ID
  }
});
