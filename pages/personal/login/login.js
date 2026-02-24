Page({
  data: {
    isRegister: false,
    phone: '',
    password: '',
    registerPhone: '',
    registerPassword: '',
    confirmPassword: '',
    code: '',
    agreed: false,
    codeDisabled: false,
    codeText: '获取验证码',
    countdown: 60
  },

  // 登录手机号输入
  onPhoneInput(e) {
    this.setData({
      phone: e.detail.value
    });
  },

  // 登录密码输入
  onPasswordInput(e) {
    this.setData({
      password: e.detail.value
    });
  },

  // 注册手机号输入
  onRegisterPhoneInput(e) {
    this.setData({
      registerPhone: e.detail.value
    });
  },

  // 验证码输入
  onCodeInput(e) {
    this.setData({
      code: e.detail.value
    });
  },

  // 注册密码输入
  onRegisterPasswordInput(e) {
    this.setData({
      registerPassword: e.detail.value
    });
  },

  // 确认密码输入
  onConfirmPasswordInput(e) {
    this.setData({
      confirmPassword: e.detail.value
    });
  },

  // 切换到注册
  switchToRegister() {
    this.setData({
      isRegister: true
    });
  },

  // 切换到登录
  switchToLogin() {
    this.setData({
      isRegister: false
    });
  },

  // 获取验证码
  getCode() {
    const phone = this.data.registerPhone;
    
    // 手机号验证
    if (!phone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      });
      return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({
        title: '手机号格式错误',
        icon: 'none'
      });
      return;
    }
    
    // 开始倒计时
    this.setData({
      codeDisabled: true
    });
    
    let countdown = 60;
    const timer = setInterval(() => {
      countdown--;
      this.setData({
        codeText: `${countdown}秒后重新获取`
      });
      
      if (countdown <= 0) {
        clearInterval(timer);
        this.setData({
          codeDisabled: false,
          codeText: '获取验证码',
          countdown: 60
        });
      }
    }, 1000);
    
    // 模拟发送验证码
    wx.showToast({
      title: '验证码已发送',
      icon: 'success'
    });
  },

  // 切换协议同意状态
  toggleAgreement() {
    this.setData({
      agreed: !this.data.agreed
    });
  },

  // 查看用户协议
  viewAgreement() {
    wx.navigateTo({
      url: '/pages/common/agreement/agreement?type=user'
    });
  },

  // 查看隐私政策
  viewPrivacy() {
    wx.navigateTo({
      url: '/pages/common/agreement/agreement?type=privacy'
    });
  },

  // 忘记密码
  goToForgetPassword() {
    wx.navigateTo({
      url: '/pages/personal/forget-password/forget-password'
    });
  },

  // 处理登录
  handleLogin() {
    const { phone, password } = this.data;
    
    // 表单验证
    if (!phone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      });
      return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({
        title: '手机号格式错误',
        icon: 'none'
      });
      return;
    }
    
    if (!password) {
      wx.showToast({
        title: '请输入密码',
        icon: 'none'
      });
      return;
    }
    
    // 模拟登录请求
    wx.showLoading({
      title: '登录中...',
    });
    
    setTimeout(() => {
      wx.hideLoading();
      
      // 模拟登录成功
      const userInfo = {
        phone: phone,
        nickname: '用户' + phone.slice(-4),
        avatar: '/images/default-avatar.png',
        signature: '热爱运动，享受生活',
        level: '普通会员'
      };
      
      // 保存登录状态
      wx.setStorageSync('token', 'mock_token_' + Date.now());
      wx.setStorageSync('userInfo', userInfo);
      
      wx.showToast({
        title: '登录成功',
        icon: 'success'
      });
      
      // 返回上一页
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }, 1500);
  },

  // 处理注册
  handleRegister() {
    const {
      registerPhone,
      code,
      registerPassword,
      confirmPassword,
      agreed
    } = this.data;
    
    // 表单验证
    if (!registerPhone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      });
      return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(registerPhone)) {
      wx.showToast({
        title: '手机号格式错误',
        icon: 'none'
      });
      return;
    }
    
    if (!code) {
      wx.showToast({
        title: '请输入验证码',
        icon: 'none'
      });
      return;
    }
    
    if (!registerPassword) {
      wx.showToast({
        title: '请输入密码',
        icon: 'none'
      });
      return;
    }
    
    if (registerPassword.length < 6 || registerPassword.length > 20) {
      wx.showToast({
        title: '密码长度为6-20位',
        icon: 'none'
      });
      return;
    }
    
    if (registerPassword !== confirmPassword) {
      wx.showToast({
        title: '两次密码不一致',
        icon: 'none'
      });
      return;
    }
    
    if (!agreed) {
      wx.showToast({
        title: '请同意用户协议',
        icon: 'none'
      });
      return;
    }
    
    // 模拟注册请求
    wx.showLoading({
      title: '注册中...',
    });
    
    setTimeout(() => {
      wx.hideLoading();
      
      wx.showToast({
        title: '注册成功',
        icon: 'success'
      });
      
      // 注册成功后自动登录
      const userInfo = {
        phone: registerPhone,
        nickname: '用户' + registerPhone.slice(-4),
        avatar: '/images/default-avatar.png',
        signature: '热爱运动，享受生活',
        level: '普通会员'
      };
      
      wx.setStorageSync('token', 'mock_token_' + Date.now());
      wx.setStorageSync('userInfo', userInfo);
      
      // 返回上一页
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }, 1500);
  },

  // 微信手机号授权
  onGetPhoneNumber(e) {
    if (e.detail.errMsg === 'getPhoneNumber:ok') {
      // 这里可以获取到加密数据，需要后端解密
      console.log('获取手机号成功', e.detail);
      
      // 模拟微信登录
      wx.showLoading({
        title: '登录中...',
      });
      
      setTimeout(() => {
        wx.hideLoading();
        
        const userInfo = {
          phone: '138****8888',
          nickname: '微信用户',
          avatar: '/images/default-avatar.png',
          signature: '通过微信登录',
          level: '普通会员'
        };
        
        wx.setStorageSync('token', 'mock_token_' + Date.now());
        wx.setStorageSync('userInfo', userInfo);
        
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        });
        
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }, 1500);
    } else {
      wx.showToast({
        title: '授权失败',
        icon: 'none'
      });
    }
  }
});