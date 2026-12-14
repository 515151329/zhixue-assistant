from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import jwt
import datetime
import os
import httpx

app = FastAPI()

# 允许跨域（解决小程序请求问题）
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"],
)

SECRET_KEY = "your_super_secret_key_123"
# ⚠️ 核心要求：API Key 绝对不能写死在代码里，从环境变量读取
LLM_API_KEY = os.getenv("LLM_API_KEY", "sk-mock-key-for-testing") 

# ================= 数据模型 =================
class LoginData(BaseModel):
    username: str
    password: str

class TodoItem(BaseModel):
    content: str
    is_completed: bool = False

class AIPrompt(BaseModel):
    task_title: str

# ================= 鉴权与接口 =================
@app.post("/api/login")
def login(data: LoginData):
    # 简化演示：实际应查库对比密码哈希
    if data.username == "admin" and data.password == "123456":
        payload = {
            "sub": data.username,
            "exp": datetime.datetime.utcnow() + datetime.timedelta(days=1)
        }
        token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")
        return {"token": token, "message": "登录成功"}
    raise HTTPException(status_code=401, detail="用户名或密码错误")

def verify_token(authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="未提供Token")
    try:
        token = authorization.replace("Bearer ", "")
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return payload["sub"]
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token已过期")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token无效")

@app.get("/api/todos")
def get_todos(user: str = Depends(verify_token)):
    # 模拟数据库返回数据 (实际应查SQLite)
    return [{"id": 1, "content": "学习操作系统", "is_completed": False}]

# ================= AI 代理接口 (R6要求) =================
@app.post("/api/ai/suggest")
async def ai_suggest(prompt: AIPrompt, user: str = Depends(verify_token)):
    # 模拟调用大模型 API (例如 DeepSeek 或 阿里通义千问)
    # 真实环境中用 httpx.post 调用，此处模拟返回
    return {"suggestion": f"关于「{prompt.task_title}」，建议先拆解为3个步骤，第一步做资料搜集。"}