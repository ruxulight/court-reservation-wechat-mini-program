Page({
  data: {
    // 用户信息
    isLogin: false,
    userInfo: {
      avatar: '/images/default-avatar.png',
      nickname: '微信用户',
      signature: '这个人很懒，什么都没写~',
      phone: '138****0000'
    },
    
    // 性别
    gender: 0,
    genderOptions: ['未设置', '男', '女'],
    
    // 安全相关
    realNameStatus: 'unverified',
    securityLevel: 'medium',
    passwordSet: true,
    phoneBound: true,
    
    // 设置相关
    notificationEnabled: true,
    nightMode: false,
    cacheSize: '0.0MB',
    appVersion: '1.0.0',
    
    // 弹窗控制
    showPasswordModal: false,
    showRealNameModal: false,
    showPhoneModal: false,
    showInfoModal: false,
    showGenderModal: false,
    showSecurityModal: false,
    
    // 表单数据
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
    realName: '',
    idCard: '',
    newPhone: '',
    smsCode: '',
    editType: '', // nickname, signature
    editValue: '',
    
    // 倒计时
    countdown: 0,
    countdownText: '发送验证码'
  },

  onLoad() {
    this.checkLoginStatus();
    this.loadSettings();
    this.calculateSecurityLevel();
  },

  onShow() {
    this.checkCacheSize();
  },

  // ========== 登录状态 ==========
  checkLoginStatus() {
    const token = wx.getStorageSync('token');
    const userInfo = wx.getStorageSync('userInfo');
    
    if (token && userInfo) {
      this.setData({
        isLogin: true,
        userInfo: userInfo
      });
    }
  },

  // ========== 加载设置 ==========
  loadSettings() {
    // 从本地存储加载设置
    const settings = {
      notificationEnabled: wx.getStorageSync('notificationEnabled') !== false,
      nightMode: wx.getStorageSync('nightMode') || false,
      gender: wx.getStorageSync('gender') || 0,
      realNameStatus: wx.getStorageSync('realNameStatus') || 'unverified',
      realName: wx.getStorageSync('realName') || '',
      idCard: wx.getStorageSync('idCard') || ''
    };
    
    this.setData(settings);
  },

  // ========== 个人信息修改 ==========
  // 1. 修改头像
  changeAvatar() {
    if (!this.data.isLogin) {
      this.showLoginTip();
      return;
    }
    
    wx.showActionSheet({
      itemList: ['拍照', '从相册选择'],
      success: (res) => {
        if (res.tapIndex === undefined) return;
        
        const sourceType = res.tapIndex === 0 ? ['camera'] : ['album'];
        
        wx.chooseImage({
          count: 1,
          sizeType: ['compressed'],
          sourceType: sourceType,
          success: (res) => {
            const tempFilePath = res.tempFilePaths[0];
            
            wx.showLoading({
              title: '上传中...',
            });
            
            // 模拟上传
            setTimeout(() => {
              wx.hideLoading();
              
              // 更新头像
              const userInfo = this.data.userInfo;
              userInfo.avatar = tempFilePath;
              
              this.setData({ userInfo });
              wx.setStorageSync('userInfo', userInfo);
              
              wx.showToast({
                title: '头像更新成功',
                icon: 'success'
              });
            }, 1500);
          }
        });
      }
    });
  },

  // 2. 修改昵称
  changeNickname() {
    if (!this.data.isLogin) {
      this.showLoginTip();
      return;
    }
    
    this.setData({
      showInfoModal: true,
      editType: 'nickname',
      editValue: this.data.userInfo.nickname
    });
  },

  // 3. 修改个性签名
  changeSignature() {
    if (!this.data.isLogin) {
      this.showLoginTip();
      return;
    }
    
    this.setData({
      showInfoModal: true,
      editType: 'signature',
      editValue: this.data.userInfo.signature
    });
  },

  // 4. 修改手机号
  changePhone() {
    if (!this.data.isLogin) {
      this.showLoginTip();
      return;
    }
    
    this.setData({
      showPhoneModal: true,
      newPhone: '',
      smsCode: ''
    });
  },

  // 5. 修改性别
  changeGender() {
    if (!this.data.isLogin) {
      this.showLoginTip();
      return;
    }
    
    this.setData({
      showGenderModal: true
    });
  },

  // ========== 账号安全 ==========
  // 1. 修改密码
  changePassword() {
    if (!this.data.isLogin) {
      this.showLoginTip();
      return;
    }
    
    this.setData({
      showPasswordModal: true,
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  },

  // 2. 实名认证
  realNameAuth() {
    if (!this.data.isLogin) {
      this.showLoginTip();
      return;
    }
    
    if (this.data.realNameStatus === 'verified') {
      const realName = wx.getStorageSync('realName') || '';
      const idCard = wx.getStorageSync('idCard') || '';
      
      wx.showModal({
        title: '实名认证信息',
        content: `姓名：${realName}\n身份证：${idCard.replace(/^(.{6}).*(.{4})$/, '$1******$2')}`,
        showCancel: false
      });
      return;
    }
    
    this.setData({
      showRealNameModal: true,
      realName: '',
      idCard: ''
    });
  },

  // 3. 账号安全中心
  accountSecurity() {
    if (!this.data.isLogin) {
      this.showLoginTip();
      return;
    }
    
    this.setData({
      showSecurityModal: true
    });
  },

  // ========== 通用设置 ==========
  // 1. 关于我们
  aboutUs() {
    wx.showModal({
      title: '关于我们',
      content: '球场地预约小程序\n版本：1.0.0\n\n功能特色：\n• 在线预约各类球场\n• 智能推荐合适场地\n• 会员积分兑换礼品\n• 活动报名参与\n\n客服电话：400-123-4567\n工作时间：9:00-18:00',
      confirmText: '知道了',
      showCancel: false
    });
  },

  // 2. 联系客服
  contactService() {
    wx.showActionSheet({
      itemList: ['电话联系', '在线客服', '意见反馈'],
      success: (res) => {
        if (res.tapIndex === 0) {
          wx.makePhoneCall({
            phoneNumber: '400-123-4567'
          });
        } else if (res.tapIndex === 1) {
          wx.showModal({
            title: '在线客服',
            content: '客服工作时间：9:00-18:00\n请描述您的问题：',
            editable: true,
            placeholderText: '请输入您的问题...',
            success: (res) => {
              if (res.confirm && res.content) {
                wx.showToast({
                  title: '已提交，客服将尽快回复',
                  icon: 'success'
                });
              }
            }
          });
        } else if (res.tapIndex === 2) {
          wx.navigateTo({
            url: '/pages/common/feedback/feedback'
          });
        }
      }
    });
  },

  // 3. 消息推送开关
  toggleNotification(e) {
    const enabled = e.detail.value;
    this.setData({ notificationEnabled: enabled });
    wx.setStorageSync('notificationEnabled', enabled);
    
    wx.showToast({
      title: enabled ? '消息推送已开启' : '消息推送已关闭',
      icon: 'success'
    });
  },

  // 4. 夜间模式开关
  toggleNightMode(e) {
    const enabled = e.detail.value;
    this.setData({ nightMode: enabled });
    wx.setStorageSync('nightMode', enabled);
    
    wx.showToast({
      title: enabled ? '夜间模式已开启' : '夜间模式已关闭',
      icon: 'success'
    });
  },

  // 5. 清除缓存
  clearCache() {
    wx.showModal({
      title: '清除缓存',
      content: '确定清除所有缓存数据吗？\n（不影响账号信息）',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '清除中...' });
          
          setTimeout(() => {
            wx.clearStorageSync();
            wx.hideLoading();
            
            this.setData({ cacheSize: '0.0MB' });
            wx.showToast({
              title: '缓存已清除',
              icon: 'success'
            });
          }, 1000);
        }
      }
    });
  },

  // 6. 检查更新
  checkUpdate() {
    wx.showLoading({ title: '检查中...' });
    
    setTimeout(() => {
      wx.hideLoading();
      
      const updateManager = wx.getUpdateManager();
      
      updateManager.onCheckForUpdate((res) => {
        if (res.hasUpdate) {
          updateManager.onUpdateReady(() => {
            wx.showModal({
              title: '更新提示',
              content: '新版本已经准备好，是否重启应用？',
              success: (res) => {
                if (res.confirm) {
                  updateManager.applyUpdate();
                }
              }
            });
          });
        } else {
          wx.showModal({
            title: '检查更新',
            content: '当前已是最新版本',
            showCancel: false
          });
        }
      });
    }, 1500);
  },

  // 7. 隐私设置
  privacySetting() {
    wx.showModal({
      title: '隐私设置',
      content: '1. 我们承诺保护您的个人信息安全\n2. 仅收集必要的服务信息\n3. 不会向第三方泄露您的信息\n4. 您可以随时查看和管理个人信息',
      confirmText: '知道了',
      showCancel: false
    });
  },

  // ========== 弹窗操作 ==========
  // 1. 保存密码修改
  savePassword() {
    const { oldPassword, newPassword, confirmPassword } = this.data;
    
    // 验证
    if (!oldPassword) {
      wx.showToast({ title: '请输入原密码', icon: 'none' });
      return;
    }
    
    if (!newPassword) {
      wx.showToast({ title: '请输入新密码', icon: 'none' });
      return;
    }
    
    if (newPassword.length < 6) {
      wx.showToast({ title: '密码至少6位', icon: 'none' });
      return;
    }
    
    if (newPassword !== confirmPassword) {
      wx.showToast({ title: '两次密码不一致', icon: 'none' });
      return;
    }
    
    wx.showLoading({ title: '修改中...' });
    
    setTimeout(() => {
      wx.hideLoading();
      this.closeModal();
      wx.showToast({ title: '密码修改成功', icon: 'success' });
      
      // 重新计算安全等级
      this.calculateSecurityLevel();
    }, 2000);
  },

  // 2. 提交实名认证
  submitRealNameAuth() {
    const { realName, idCard } = this.data;
    
    if (!realName) {
      wx.showToast({ title: '请输入真实姓名', icon: 'none' });
      return;
    }
    
    if (!idCard) {
      wx.showToast({ title: '请输入身份证号', icon: 'none' });
      return;
    }
    
    // 简单验证身份证
    if (!/(^\d{15}$)|(^\d{17}(\d|X|x)$)/.test(idCard)) {
      wx.showToast({ title: '身份证格式不正确', icon: 'none' });
      return;
    }
    
    wx.showLoading({ title: '认证中...' });
    
    setTimeout(() => {
      wx.hideLoading();
      
      this.setData({ realNameStatus: 'verified' });
      wx.setStorageSync('realNameStatus', 'verified');
      wx.setStorageSync('realName', realName);
      wx.setStorageSync('idCard', idCard);
      
      this.closeModal();
      wx.showToast({ title: '实名认证成功', icon: 'success' });
      
      // 重新计算安全等级
      this.calculateSecurityLevel();
    }, 2000);
  },

  // 3. 发送短信验证码
  sendSmsCode() {
    const phone = this.data.newPhone;
    
    if (!phone || !/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({ title: '请输入正确手机号', icon: 'none' });
      return;
    }
    
    if (this.data.countdown > 0) return;
    
    // 开始倒计时
    this.setData({ countdown: 60 });
    this.startCountdown();
    
    wx.showLoading({ title: '发送中...' });
    
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: '验证码已发送', icon: 'success' });
    }, 1000);
  },

  // 4. 提交手机号修改
  submitPhoneChange() {
    const { newPhone, smsCode } = this.data;
    
    if (!newPhone || !/^1[3-9]\d{9}$/.test(newPhone)) {
      wx.showToast({ title: '请输入正确手机号', icon: 'none' });
      return;
    }
    
    if (!smsCode) {
      wx.showToast({ title: '请输入验证码', icon: 'none' });
      return;
    }
    
    wx.showLoading({ title: '修改中...' });
    
    setTimeout(() => {
      wx.hideLoading();
      
      const userInfo = this.data.userInfo;
      userInfo.phone = newPhone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
      
      this.setData({ userInfo });
      wx.setStorageSync('userInfo', userInfo);
      
      this.closeModal();
      wx.showToast({ title: '手机号修改成功', icon: 'success' });
      
      // 重新计算安全等级
      this.calculateSecurityLevel();
    }, 2000);
  },

  // 5. 保存个人信息修改
  saveInfoChange() {
    const { editType, editValue } = this.data;
    
    if (!editValue.trim()) {
      wx.showToast({ title: '内容不能为空', icon: 'none' });
      return;
    }
    
    if (editType === 'nickname' && (editValue.length < 2 || editValue.length > 10)) {
      wx.showToast({ title: '昵称长度2-10个字符', icon: 'none' });
      return;
    }
    
    wx.showLoading({ title: '保存中...' });
    
    setTimeout(() => {
      wx.hideLoading();
      
      const userInfo = this.data.userInfo;
      
      if (editType === 'nickname') {
        userInfo.nickname = editValue;
      } else if (editType === 'signature') {
        userInfo.signature = editValue;
      }
      
      this.setData({ userInfo });
      wx.setStorageSync('userInfo', userInfo);
      
      this.closeModal();
      wx.showToast({ title: '修改成功', icon: 'success' });
    }, 1000);
  },

  // 6. 选择性别
  selectGender(e) {
    const gender = parseInt(e.currentTarget.dataset.gender);
    this.setData({ gender });
  },

  // 7. 保存性别
  saveGender() {
    wx.showLoading({ title: '保存中...' });
    
    setTimeout(() => {
      wx.hideLoading();
      wx.setStorageSync('gender', this.data.gender);
      this.closeModal();
      wx.showToast({ title: '性别设置成功', icon: 'success' });
    }, 1000);
  },

  // 8. 查看登录设备
  viewLoginDevices() {
    wx.showModal({
      title: '登录设备管理',
      content: '当前设备：iPhone 12\n登录时间：2023-10-15 14:30\n登录地点：上海市\n\n其他设备：\n• iPhone 8 - 2023-10-10 09:20\n• 华为P40 - 2023-10-05 18:45',
      confirmText: '知道了',
      showCancel: false
    });
  },

  // ========== 工具函数 ==========
  // 输入框变化
  onInputChange(e) {
    const field = e.currentTarget.dataset.field;
    const value = e.detail.value;
    this.setData({ [field]: value });
  },

  // 关闭所有弹窗
  closeModal() {
    this.setData({
      showPasswordModal: false,
      showRealNameModal: false,
      showPhoneModal: false,
      showInfoModal: false,
      showGenderModal: false,
      showSecurityModal: false
    });
  },

  // 显示登录提示
  showLoginTip() {
    wx.showModal({
      title: '提示',
      content: '请先登录',
      confirmText: '去登录',
      success: (res) => {
        if (res.confirm) {
          wx.navigateTo({
            url: '/pages/personal/login/login'
          });
        }
      }
    });
  },

  // 检查缓存大小
  checkCacheSize() {
    wx.getStorageInfo({
      success: (res) => {
        const size = (res.currentSize / 1024).toFixed(1);
        this.setData({ cacheSize: size + 'MB' });
      }
    });
  },

  // 计算安全等级
  calculateSecurityLevel() {
    let score = 0;
    
    // 密码设置 +30
    if (this.data.passwordSet) score += 30;
    
    // 实名认证 +40
    if (this.data.realNameStatus === 'verified') score += 40;
    
    // 手机绑定 +30
    if (this.data.phoneBound) score += 30;
    
    let securityLevel = 'low';
    if (score >= 80) securityLevel = 'high';
    else if (score >= 50) securityLevel = 'medium';
    
    this.setData({ securityLevel });
  },

  // 倒计时
  startCountdown() {
    const timer = setInterval(() => {
      let countdown = this.data.countdown - 1;
      
      if (countdown <= 0) {
        clearInterval(timer);
        this.setData({
          countdown: 0,
          countdownText: '发送验证码'
        });
        return;
      }
      
      this.setData({
        countdown,
        countdownText: `${countdown}秒后重发`
      });
    }, 1000);
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync();
          wx.reLaunch({
            url: '/pages/index/index'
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