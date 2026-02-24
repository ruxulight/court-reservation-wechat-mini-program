Page({
  data: {
    activeTab: 'all',
    orderList: []
  },

  onLoad(options) {
    const type = options.type || 'all';
    this.setData({
      activeTab: type
    });
    
    this.loadOrders(type);
  },

  // 切换选项卡
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      activeTab: tab
    });
    
    this.loadOrders(tab);
  },

  // 加载订单数据
  loadOrders(type) {
    // 模拟订单数据
    const mockOrders = {
      all: [
        {
          id: '1',
          orderNo: 'OD20231015001',
          courtName: '星辰篮球馆',
          courtType: '篮球场',
          courtSize: '半场',
          courtImage: '/images/court1.jpg',
          date: '2023-10-15',
          time: '14:00-16:00',
          duration: 2,
          price: 120,
          status: 'unpaid',
          statusText: '待付款'
        },
        {
          id: '2',
          orderNo: 'OD20231015002',
          courtName: '阳光羽毛球馆',
          courtType: '羽毛球场',
          courtSize: '标准场',
          courtImage: '/images/court2.jpg',
          date: '2023-10-16',
          time: '19:00-21:00',
          duration: 2,
          price: 80,
          status: 'pending',
          statusText: '待使用'
        },
        {
          id: '3',
          orderNo: 'OD20231014001',
          courtName: '动力网球中心',
          courtType: '网球场',
          courtSize: '标准场',
          courtImage: '/images/court3.jpg',
          date: '2023-10-14',
          time: '10:00-12:00',
          duration: 2,
          price: 150,
          status: 'evaluate',
          statusText: '待评价'
        }
      ],
      unpaid: [
        {
          id: '1',
          orderNo: 'OD20231015001',
          courtName: '星辰篮球馆',
          courtType: '篮球场',
          courtSize: '半场',
          courtImage: '/images/court1.jpg',
          date: '2023-10-15',
          time: '14:00-16:00',
          duration: 2,
          price: 120,
          status: 'unpaid',
          statusText: '待付款'
        }
      ],
      pending: [
        {
          id: '2',
          orderNo: 'OD20231015002',
          courtName: '阳光羽毛球馆',
          courtType: '羽毛球场',
          courtSize: '标准场',
          courtImage: '/images/court2.jpg',
          date: '2023-10-16',
          time: '19:00-21:00',
          duration: 2,
          price: 80,
          status: 'pending',
          statusText: '待使用'
        }
      ],
      evaluate: [
        {
          id: '3',
          orderNo: 'OD20231014001',
          courtName: '动力网球中心',
          courtType: '网球场',
          courtSize: '标准场',
          courtImage: '/images/court3.jpg',
          date: '2023-10-14',
          time: '10:00-12:00',
          duration: 2,
          price: 150,
          status: 'evaluate',
          statusText: '待评价'
        }
      ],
      refund: []
    };

    this.setData({
      orderList: mockOrders[type] || []
    });
  },

  // 查看订单详情
  viewOrderDetail(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/personal/order-detail/order-detail?id=${orderId}`
    });
  },

  // 取消订单
  cancelOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认取消',
      content: '确定要取消该订单吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '处理中...',
          });
          
          setTimeout(() => {
            wx.hideLoading();
            wx.showToast({
              title: '订单已取消',
              icon: 'success'
            });
            
            // 重新加载订单
            this.loadOrders(this.data.activeTab);
          }, 1000);
        }
      }
    });
  },

  // 去支付
  goToPay(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.navigateTo({
      url: `/pages/payment/payment?orderId=${orderId}`
    });
  },

  // 查看核销码
  viewCode(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.navigateTo({
      url: `/pages/personal/verify-code/verify-code?orderId=${orderId}`
    });
  },

  // 去评价
  goToEvaluate(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.navigateTo({
      url: `/pages/personal/evaluate/evaluate?orderId=${orderId}`
    });
  },

  // 退款详情
  viewRefundDetail(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.navigateTo({
      url: `/pages/personal/refund-detail/refund-detail?id=${orderId}`
    });
  },

  // 删除订单
  deleteOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '删除后不可恢复，确认删除？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '已删除',
            icon: 'success'
          });
          
          // 从列表中移除
          const newList = this.data.orderList.filter(item => item.id !== orderId);
          this.setData({
            orderList: newList
          });
        }
      }
    });
  },

  // 再次预约
  rebook(e) {
    const orderId = e.currentTarget.dataset.id;
    const order = this.data.orderList.find(item => item.id === orderId);
    
    if (order) {
      wx.switchTab({
        url: '/pages/book/book'
      });
    }
  },

  // 去预约
  goToBook() {
    wx.switchTab({
      url: '/pages/book/book'
    });
  }
});