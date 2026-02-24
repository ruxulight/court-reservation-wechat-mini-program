Page({
  onLoad() {
    wx.showModal({
      title: '提示',
      content: '请点击底部"我的"进入个人中心',
      showCancel: false
    });
  }
})