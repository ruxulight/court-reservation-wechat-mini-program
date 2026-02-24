Page({
  data: {
    activeTab: 'points',
    couponActiveTab: 'usable',
    points: 1250,
    couponsCount: 3,
    pointsRecords: [],
    usableCoupons: [],
    usedCoupons: [],
    expiredCoupons: [],
    currentCoupons: [],
    favorites: [],
    activities: [],
    
    // 积分规则数据（从第二个Page合并过来的）
    pointsRules: [
      {
        title: '积分获取规则',
        expanded: true,
        rules: [
          '消费1元 = 1积分',
          '每日签到 = 10积分',
          '评价订单 = 20积分',
          '邀请好友 = 100积分/人',
          '参加活动 = 50-200积分'
        ]
      },
      {
        title: '积分使用规则',
        expanded: false,
        rules: [
          '100积分 = 1元抵扣',
          '积分可用于预约抵扣',
          '积分可兑换优惠券',
          '积分可兑换礼品'
        ]
      }
    ],
    
    // 积分兑换商品（从第二个Page合并过来的）
    exchangeItems: [
      {
        id: '1',
        name: '5元优惠券',
        points: 500,
        image: '/images/exchange1.png'
      },
      {
        id: '2',
        name: '10元优惠券',
        points: 1000,
        image: '/images/exchange2.png'
      },
      {
        id: '3',
        name: '运动水杯',
        points: 1500,
        image: '/images/exchange3.png'
      }
    ],
    
    // 优惠券详情（从第二个Page合并过来的）
    showCouponDetail: false,
    currentCoupon: null
  },

  onLoad(options) {
    const type = options.type || 'points';
    this.setData({
      activeTab: type
    });
    
    this.loadData();
  },

  // 加载数据
  loadData() {
    // 加载积分记录
    this.loadPointsRecords();
    
    // 加载优惠券
    this.loadCoupons();
    
    // 加载收藏
    this.loadFavorites();
    
    // 加载活动
    this.loadActivities();
  },

  // 加载积分记录
  loadPointsRecords() {
    const records = [
      {
        id: '1',
        title: '消费获得积分',
        time: '2023-10-15 14:30',
        points: 120,
        type: 'add'
      },
      {
        id: '2',
        title: '每日签到',
        time: '2023-10-15 09:00',
        points: 10,
        type: 'add'
      },
      {
        id: '3',
        title: '评价订单',
        time: '2023-10-14 18:20',
        points: 20,
        type: 'add'
      },
      {
        id: '4',
        title: '积分抵扣',
        time: '2023-10-13 19:15',
        points: 50,
        type: 'subtract'
      },
      {
        id: '5',
        title: '邀请好友',
        time: '2023-10-12 11:30',
        points: 100,
        type: 'add'
      }
    ];
    
    this.setData({
      pointsRecords: records
    });
  },

  // 加载优惠券
  loadCoupons() {
    const usable = [
      {
        id: '1',
        value: '20',
        type: '元',
        title: '新用户专享券',
        condition: 100,
        expireTime: '2023-11-30'
      },
      {
        id: '2',
        value: '30',
        type: '元',
        title: '周末特惠券',
        condition: 150,
        expireTime: '2023-11-15'
      },
      {
        id: '3',
        value: '8.8',
        type: '折',
        title: '会员专享券',
        condition: 200,
        expireTime: '2023-11-20'
      }
    ];
    
    const used = [
      {
        id: '4',
        value: '10',
        type: '元',
        title: '通用优惠券',
        condition: 50,
        expireTime: '2023-10-10'
      }
    ];
    
    const expired = [
      {
        id: '5',
        value: '15',
        type: '元',
        title: '国庆专享券',
        condition: 100,
        expireTime: '2023-10-07'
      }
    ];
    
    this.setData({
      usableCoupons: usable,
      usedCoupons: used,
      expiredCoupons: expired,
      currentCoupons: usable,
      couponsCount: usable.length
    });
  },

  // 加载收藏
  loadFavorites() {
    const favorites = [
      {
        id: '1',
        name: '星辰篮球馆',
        type: '篮球场',
        size: '标准全场',
        price: 80,
        distance: 2.5,
        image: '/images/court1.jpg'
      },
      {
        id: '2',
        name: '阳光羽毛球馆',
        type: '羽毛球场',
        size: '标准场',
        price: 60,
        distance: 1.8,
        image: '/images/court2.jpg'
      },
      {
        id: '3',
        name: '动力网球中心',
        type: '网球场',
        size: '标准场',
        price: 120,
        distance: 3.2,
        image: '/images/court3.jpg'
      }
    ];
    
    this.setData({
      favorites: favorites
    });
  },

  // 加载活动
  loadActivities() {
    const activities = [
      {
        id: '1',
        title: '周末篮球友谊赛',
        time: '2023-10-21 14:00-18:00',
        desc: '周末篮球友谊赛，报名即送饮料',
        image: '/images/activity1.jpg',
        status: 'ongoing'
      },
      {
        id: '2',
        title: '羽毛球新手训练营',
        time: '2023-10-28 10:00-12:00',
        desc: '专业教练指导，适合零基础学员',
        image: '/images/activity2.jpg',
        status: 'ongoing'
      },
      {
        id: '3',
        title: '网球公开体验课',
        time: '2023-10-15 已结束',
        desc: '网球基础教学体验',
        image: '/images/activity3.jpg',
        status: 'ended'
      }
    ];
    
    this.setData({
      activities: activities
    });
  },

  // 切换主选项卡
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      activeTab: tab
    });
  },

  // 切换优惠券选项卡
  switchCouponTab(e) {
    const tab = e.currentTarget.dataset.tab;
    let currentCoupons = [];
    
    if (tab === 'usable') {
      currentCoupons = this.data.usableCoupons;
    } else if (tab === 'used') {
      currentCoupons = this.data.usedCoupons;
    } else {
      currentCoupons = this.data.expiredCoupons;
    }
    
    this.setData({
      couponActiveTab: tab,
      currentCoupons: currentCoupons
    });
  },

  // 查看积分明细
  goToPointsDetail() {
    wx.showModal({
      title: '积分明细',
      content: '当前积分：1250分\n可用积分：1200分\n冻结积分：50分',
      showCancel: false
    });
  },

  // 使用优惠券
  goToCoupons() {
    this.setData({
      activeTab: 'coupons'
    });
  },

  // 使用优惠券
  useCoupon(e) {
    const couponId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '使用优惠券',
      content: '确定使用此优惠券吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '优惠券已使用',
            icon: 'success'
          });
        }
      }
    });
  },

  // 去发现
  goToDiscover() {
    wx.showModal({
      title: '提示',
      content: '请到首页发现更多球场',
      showCancel: false
    });
  },

  // 预约球场
  bookCourt(e) {
    const courtId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '立即预约',
      content: '确定预约此球场吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '预约成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 移除收藏
  removeFavorite(e) {
    const favoriteId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '移除收藏',
      content: '确定移除此收藏吗？',
      success: (res) => {
        if (res.confirm) {
          const newFavorites = this.data.favorites.filter(item => item.id !== favoriteId);
          this.setData({
            favorites: newFavorites
          });
          
          wx.showToast({
            title: '已移除收藏',
            icon: 'success'
          });
        }
      }
    });
  },

  // 查看活动
  viewActivity(e) {
    const activityId = e.currentTarget.dataset.id;
    const activity = this.data.activities.find(item => item.id === activityId);
    
    if (activity) {
      wx.showModal({
        title: activity.title,
        content: `时间：${activity.time}\n\n${activity.desc}`,
        showCancel: activity.status === 'ongoing',
        confirmText: activity.status === 'ongoing' ? '立即报名' : '知道了',
        success: (res) => {
          if (res.confirm && activity.status === 'ongoing') {
            wx.showToast({
              title: '报名成功',
              icon: 'success'
            });
          }
        }
      });
    }
  },

  // 阻止事件冒泡（从第二个Page合并过来的）
  stopPropagation(e) {
    // 空函数，用于阻止事件冒泡
  },

  // 跳转到积分详情（从第二个Page合并过来的）
  goToPointsDetailNew() {
    wx.navigateTo({
      url: '/pages/personal/points-detail/points-detail'
    });
  },

  // 跳转到优惠券列表（从第二个Page合并过来的）
  goToCouponList() {
    this.setData({
      activeTab: 'coupons'
    });
  },

  // 切换规则展开状态（从第二个Page合并过来的）
  toggleRule(e) {
    const index = e.currentTarget.dataset.index;
    const rules = this.data.pointsRules;
    rules[index].expanded = !rules[index].expanded;
    
    this.setData({
      pointsRules: rules
    });
  },

  // 积分兑换（从第二个Page合并过来的）
  exchangePoints(e) {
    const itemId = e.currentTarget.dataset.id;
    const item = this.data.exchangeItems.find(item => item.id === itemId);
    
    if (!item) return;
    
    if (this.data.points < item.points) {
      wx.showModal({
        title: '积分不足',
        content: `兑换${item.name}需要${item.points}积分，您当前只有${this.data.points}积分`,
        showCancel: false
      });
      return;
    }
    
    wx.showModal({
      title: '确认兑换',
      content: `确定使用${item.points}积分兑换${item.name}吗？`,
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '兑换中...',
          });
          
          setTimeout(() => {
            wx.hideLoading();
            
            // 更新积分
            const newPoints = this.data.points - item.points;
            this.setData({
              points: newPoints
            });
            
            // 添加兑换记录
            const newRecord = {
              id: Date.now().toString(),
              title: `兑换${item.name}`,
              time: this.formatTime(new Date()),
              points: item.points,
              type: 'subtract'
            };
            
            const newRecords = [newRecord, ...this.data.pointsRecords];
            this.setData({
              pointsRecords: newRecords
            });
            
            wx.showToast({
              title: '兑换成功',
              icon: 'success'
            });
          }, 1500);
        }
      }
    });
  },

  // 查看优惠券详情（从第二个Page合并过来的）
  viewCouponDetail(e) {
    const couponId = e.currentTarget.dataset.id;
    const coupon = this.data.currentCoupons.find(item => item.id === couponId);
    
    if (coupon) {
      this.setData({
        showCouponDetail: true,
        currentCoupon: coupon
      });
    }
  },

  // 关闭优惠券详情（从第二个Page合并过来的）
  closeCouponDetail() {
    this.setData({
      showCouponDetail: false,
      currentCoupon: null
    });
  },

  // 立即使用优惠券（从第二个Page合并过来的）
  useCouponNow() {
    const coupon = this.data.currentCoupon;
    
    wx.showModal({
      title: '使用优惠券',
      content: `确定使用${coupon.title}吗？`,
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '优惠券已使用',
            icon: 'success'
          });
          
          // 标记为已使用
          this.closeCouponDetail();
        }
      }
    });
  },

  // 格式化时间（从第二个Page合并过来的）
  formatTime(date) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hour = date.getHours().toString().padStart(2, '0');
    const minute = date.getMinutes().toString().padStart(2, '0');
    
    return `${year}-${month}-${day} ${hour}:${minute}`;
  }
});