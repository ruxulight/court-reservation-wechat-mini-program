Page({
  data: {
    isLogin: false,
    userInfo: {},
    orderStats: {
      total: 0,
      unpaid: 0,
      pending: 0,
      evaluate: 0,
      refund: 0
    },
    assetInfo: {
      points: 0,
      coupons: 0,
      favorites: 0,
      activities: 0
    }
  },

  onLoad() {
    // 检查登录状态
    this.checkLoginStatus();
  },

  onShow() {
    // 每次页面显示时刷新数据
    this.loadUserData();
  },

  // 检查登录状态
  checkLoginStatus() {
    const token = wx.getStorageSync('token');
    const userInfo = wx.getStorageSync('userInfo');
    
    if (token && userInfo) {
      this.setData({
        isLogin: true,
        userInfo: userInfo
      });
    } else {
      this.setData({
        isLogin: false
      });
    }
  },

  // 加载用户数据
  loadUserData() {
    if (!this.data.isLogin) return;
    
    // 获取订单统计
    this.getOrderStats();
    
    // 获取资产信息
    this.getAssetInfo();
  },

  // 获取订单统计
  getOrderStats() {
    // 模拟数据，实际应调用API
    const stats = {
      total: 5,
      unpaid: 1,
      pending: 2,
      evaluate: 1,
      refund: 1
    };
    
    this.setData({
      orderStats: stats
    });
  },

  // 获取资产信息
  getAssetInfo() {
    // 模拟数据，实际应调用API
    const assets = {
      points: 1250,
      coupons: 3,
      favorites: 8,
      activities: 2
    };
    
    this.setData({
      assetInfo: assets
    });
  },

  // 跳转到登录页面
  goToLogin() {
    wx.navigateTo({
      url: '/pages/personal/login/login'
    });
  },

  // 跳转到订单管理
  goToOrders(e) {
    if (!this.data.isLogin) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      return;
    }
    
    const type = e.currentTarget.dataset.type || 'all';
    wx.navigateTo({
      url: `/pages/personal/orders/orders?type=${type}`
    });
  },

  // 跳转到资产管理
  goToAssets(e) {
    if (!this.data.isLogin) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      return;
    }
    
    const type = e.currentTarget.dataset.type || 'points';
    wx.navigateTo({
      url: `/pages/personal/assets/assets?type=${type}`
    });
  },

  // 跳转到设置页面
  goToSettings() {
    if (!this.data.isLogin) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      return;
    }
    
    wx.navigateTo({
      url: '/pages/personal/settings/settings'
    });
  },

  // 联系客服
  contactService() {
    wx.makePhoneCall({
      phoneNumber: '400-123-4567'
    });
  },

  // 关于我们
  aboutUs() {
    wx.navigateTo({
      url: '/pages/common/about/about'
    });
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除本地存储
          wx.removeStorageSync('token');
          wx.removeStorageSync('userInfo');
          
          // 更新页面状态
          this.setData({
            isLogin: false,
            userInfo: {},
            orderStats: {
              total: 0,
              unpaid: 0,
              pending: 0,
              evaluate: 0,
              refund: 0
            },
            assetInfo: {
              points: 0,
              coupons: 0,
              favorites: 0,
              activities: 0
            }
          });
          
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          });
        }
      }
    });
  }
});