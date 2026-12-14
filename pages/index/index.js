Page({
  data: { 
    todos: [], 
    aiText: '点击上方按钮获取建议...' 
  },
  
  onShow() {
    // 每次进入页面检查 Token
    const token = wx.getStorageSync('token');
    if (!token) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      setTimeout(() => {
        wx.redirectTo({ url: '/pages/login/login' });
      }, 1000);
      return;
    }
    this.getTodos(token);
  },

  getTodos(token) {
    wx.request({
      url: 'http://127.0.0.1:8000/api/todos',
      header: { 'Authorization': 'Bearer ' + token }, // 携带 Token
      success: (res) => {
        if(res.statusCode === 200) {
          this.setData({ todos: res.data });
        }
      }
    });
  },

  askAI() {
    const token = wx.getStorageSync('token');
    wx.showLoading({ title: 'AI 思考中...' });
    wx.request({
      url: 'http://127.0.0.1:8000/api/ai/suggest',
      method: 'POST',
      header: { 'Authorization': 'Bearer ' + token },
      data: { task_title: "期末大作业" },
      success: (res) => {
        wx.hideLoading();
        if(res.statusCode === 200) {
          this.setData({ aiText: res.data.suggestion });
        }
      },
      fail: () => {
        wx.hideLoading();
        wx.showToast({ title: '网络错误', icon: 'none' });
      }
    });
  }
});