// pages/profile/profile.js
Page({
  data: {
    isExpanded: false
  },

  onLoad() {
    // 页面加载
  },

  onShow() {
    // 页面显示
  },

  // 编辑资料
  onEdit() {
    wx.navigateTo({
      url: '/pages/user/user'
    });
  },

  // 展开/收起简介
  toggleBio() {
    this.setData({
      isExpanded: !this.data.isExpanded
    });
  },

  // 页面跳转
  navigateTo(e) {
    const url = e.currentTarget.dataset.url;
    if (url) {
      wx.navigateTo({ url });
    }
  }
});