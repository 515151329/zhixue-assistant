Page({
  data: { 
    username: '', 
    password: '' 
  },
  onUserInput(e) { 
    this.setData({ username: e.detail.value }) 
  },
  onPwdInput(e) { 
    this.setData({ password: e.detail.value }) 
  },
  
  doLogin() {
    if (!this.data.username || !this.data.password) {
      wx.showToast({ title: '请输入账号和密码', icon: 'none' });
      return;
    }
    
    wx.showLoading({ title: '登录中...' });
    // ⚠️ 这里连接的正是你 VS Code 跑起来的 FastAPI 后端
    wx.request({
      url: 'http://127.0.0.1:8000/api/login',
      method: 'POST',
      data: { 
        username: this.data.username, 
        password: this.data.password 
      },
      success: (res) => {
        wx.hideLoading();
        if (res.statusCode === 200) {
          wx.setStorageSync('token', res.data.token); // 存下 JWT 令牌
          wx.showToast({ title: '登录成功', icon: 'success' });
          // 跳转到主页
          wx.redirectTo({ url: '/pages/index/index' });
        } else {
          wx.showToast({ title: '账号或密码错误', icon: 'none' });
        }
      },
      fail: (err) => {
        wx.hideLoading();
        wx.showToast({ title: '连接后端失败', icon: 'none' });
        console.error('请求失败', err);
      }
    });
  }
});