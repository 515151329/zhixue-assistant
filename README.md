# 智学助手

基于 FastAPI + 微信小程序的待办与 AI 学习助手。
## 技术栈
- 前端：微信小程序原生框架
- 后端：FastAPI
- 鉴权：JWT
- 大模型：后端代理调用
## 启动后端
pip install -r requirements.txt
uvicorn main:app --reload
## 默认账号
admin / 123456
## 前端运行
用微信开发者工具打开项目，在详情-本地设置中勾选“不校验合法域名”。
## 接口
- POST /api/login
- GET /api/todos
- POST /api/ai/suggest
## 页面
登录、待办、专注、统计、我的
## 测试
测试了登录、错误密码、无Token访问、AI建议等场景。
