// login.js
Page({
  data: {
    phoneNumber: '',
    verificationCode: '',
    userAvatar: '',
    agreedToTerms: false,
    codeButtonDisabled: false,
    codeButtonText: '获取验证码',
    countdown: 60,
    canLogin: false
  },

  onLoad: function(options) {
    // 页面加载时的初始化
    this.checkLoginStatus();
  },

  onShow: function() {
    // 页面显示时检查登录状态
    this.checkLoginStatus();
  },

  // 检查登录状态
  checkLoginStatus: function() {
    // 根据微信小程序CloudBase规则，小程序是天然免登录的
    // 这里可以检查用户是否已经授权过用户信息
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo && userInfo.avatarUrl) {
      this.setData({
        userAvatar: userInfo.avatarUrl
      });
    }
  },

  // 手机号输入
  onPhoneInput: function(e) {
    const phoneNumber = e.detail.value;
    this.setData({
      phoneNumber: phoneNumber
    });
    this.checkCanLogin();
  },

  // 验证码输入
  onCodeInput: function(e) {
    const verificationCode = e.detail.value;
    this.setData({
      verificationCode: verificationCode
    });
    this.checkCanLogin();
  },

  // 检查是否可以登录
  checkCanLogin: function() {
    const { phoneNumber, verificationCode, agreedToTerms } = this.data;
    const phoneRegex = /^1[3-9]\d{9}$/;
    const canLogin = phoneRegex.test(phoneNumber) && 
                    verificationCode.length === 6 && 
                    agreedToTerms;
    
    this.setData({
      canLogin: canLogin
    });
  },

  // 获取验证码
  getVerificationCode: function() {
    const { phoneNumber } = this.data;
    const phoneRegex = /^1[3-9]\d{9}$/;
    
    if (!phoneRegex.test(phoneNumber)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none',
        duration: 2000
      });
      return;
    }

    // 开始倒计时
    this.startCountdown();
    
    // 这里应该调用后端API获取验证码
    // 由于微信小程序CloudBase的特性，实际项目中可能不需要这个流程
    wx.showToast({
      title: '验证码已发送',
      icon: 'success',
      duration: 2000
    });
    
    // 模拟验证码（仅用于演示）
    console.log('模拟验证码: 123456');
  },

  // 开始倒计时
  startCountdown: function() {
    this.setData({
      codeButtonDisabled: true,
      codeButtonText: `${this.data.countdown}s后重新获取`
    });

    const timer = setInterval(() => {
      const countdown = this.data.countdown - 1;
      
      if (countdown <= 0) {
        clearInterval(timer);
        this.setData({
          codeButtonDisabled: false,
          codeButtonText: '获取验证码',
          countdown: 60
        });
      } else {
        this.setData({
          countdown: countdown,
          codeButtonText: `${countdown}s后重新获取`
        });
      }
    }, 1000);
  },

  // 处理登录
  handleLogin: function() {
    if (!this.data.canLogin) {
      return;
    }

    const { phoneNumber, verificationCode } = this.data;
    
    wx.showLoading({
      title: '登录中...',
      mask: true
    });

    // 模拟登录请求
    setTimeout(() => {
      wx.hideLoading();
      
      // 登录成功
      wx.showToast({
        title: '登录成功',
        icon: 'success',
        duration: 2000
      });

      // 保存登录状态
      wx.setStorageSync('isLoggedIn', true);
      wx.setStorageSync('phoneNumber', phoneNumber);

      // 跳转到首页
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/index/index'
        });
      }, 2000);
    }, 1500);
  },

  // 微信授权登录
  onGetUserProfile: function(e) {
    if (e.detail.errMsg === 'getUserProfile:ok') {
      const userInfo = e.detail.userInfo;
      
      // 保存用户信息
      wx.setStorageSync('userInfo', userInfo);
      
      this.setData({
        userAvatar: userInfo.avatarUrl
      });

      wx.showToast({
        title: '授权成功',
        icon: 'success',
        duration: 2000
      });

      // 根据微信小程序CloudBase规则，这里可以直接跳转
      // 因为小程序与CloudBase是天然免登录的
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/index/index'
        });
      }, 2000);
    } else {
      wx.showToast({
        title: '授权失败',
        icon: 'none',
        duration: 2000
      });
    }
  },

  // 用户协议变化
  onAgreementChange: function(e) {
    const agreedToTerms = e.detail.value.length > 0;
    this.setData({
      agreedToTerms: agreedToTerms
    });
    this.checkCanLogin();
  },

  // 显示用户协议
  showUserAgreement: function() {
    wx.showModal({
      title: '用户协议',
      content: '这里是用户协议的内容...',
      showCancel: false,
      confirmText: '我知道了'
    });
  },

  // 显示隐私政策
  showPrivacyPolicy: function() {
    wx.showModal({
      title: '隐私政策',
      content: '这里是隐私政策的内容...',
      showCancel: false,
      confirmText: '我知道了'
    });
  },

  onUnload: function() {
    // 页面卸载时清理定时器
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
});