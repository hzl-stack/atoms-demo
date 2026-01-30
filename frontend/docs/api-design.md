# API 设计文档

## 概述

本文档描述了代码生成平台的 RESTful API 接口设计。所有 API 端点都使用 JSON 格式进行数据交换。

## 基础信息

- **Base URL**: `http://localhost:3000/api`
- **认证方式**: Bearer Token (JWT)
- **内容类型**: `application/json`

## 认证接口

### 用户注册
```
POST /auth/register
```

**请求体**:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "张三"
}
```

**响应**:
```json
{
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "name": "张三"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 用户登录
```
POST /auth/login
```

**请求体**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**响应**:
```json
{
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "name": "张三"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 项目管理接口

### 获取所有项目
```
GET /projects
```

**响应**:
```json
{
  "projects": [
    {
      "id": "proj_123",
      "name": "电商平台",
      "description": "一个功能完整的电商系统",
      "members": ["user_123", "user_456"],
      "createdAt": "2026-01-20T10:00:00Z",
      "updatedAt": "2026-01-30T15:30:00Z"
    }
  ]
}
```

### 创建项目
```
POST /projects
```

**请求体**:
```json
{
  "name": "电商平台",
  "description": "一个功能完整的电商系统"
}
```

**响应**:
```json
{
  "project": {
    "id": "proj_123",
    "name": "电商平台",
    "description": "一个功能完整的电商系统",
    "members": ["user_123"],
    "createdAt": "2026-01-30T16:00:00Z",
    "updatedAt": "2026-01-30T16:00:00Z"
  }
}
```

### 获取单个项目
```
GET /projects/:id
```

**响应**:
```json
{
  "project": {
    "id": "proj_123",
    "name": "电商平台",
    "description": "一个功能完整的电商系统",
    "members": ["user_123", "user_456"],
    "files": [
      {
        "path": "index.html",
        "content": "<!DOCTYPE html>...",
        "updatedAt": "2026-01-30T15:30:00Z"
      }
    ],
    "createdAt": "2026-01-20T10:00:00Z",
    "updatedAt": "2026-01-30T15:30:00Z"
  }
}
```

### 更新项目
```
PUT /projects/:id
```

**请求体**:
```json
{
  "name": "电商平台 v2",
  "description": "更新后的描述"
}
```

### 删除项目
```
DELETE /projects/:id
```

**响应**:
```json
{
  "message": "项目删除成功"
}
```

### 邀请成员
```
POST /projects/:id/invite
```

**请求体**:
```json
{
  "email": "newmember@example.com"
}
```

**响应**:
```json
{
  "message": "邀请已发送",
  "inviteId": "invite_123"
}
```

### 移除成员
```
DELETE /projects/:id/members/:userId
```

## 聊天接口

### 发送消息
```
POST /chat/message
```

**请求体**:
```json
{
  "projectId": "proj_123",
  "message": "创建一个登录页面",
  "context": [
    {
      "role": "user",
      "content": "我需要一个电商平台"
    },
    {
      "role": "assistant",
      "content": "好的，我会为你创建..."
    }
  ]
}
```

**响应**:
```json
{
  "message": "我已经为你创建了登录页面",
  "files": [
    {
      "path": "login.html",
      "content": "<!DOCTYPE html>..."
    },
    {
      "path": "login.css",
      "content": "body { ... }"
    }
  ],
  "previewUrl": "http://preview.example.com/proj_123"
}
```

### 获取聊天历史
```
GET /chat/history/:projectId
```

**响应**:
```json
{
  "messages": [
    {
      "id": "msg_123",
      "role": "user",
      "content": "创建一个登录页面",
      "timestamp": "2026-01-30T16:00:00Z"
    },
    {
      "id": "msg_124",
      "role": "assistant",
      "content": "我已经为你创建了登录页面",
      "timestamp": "2026-01-30T16:00:05Z"
    }
  ]
}
```

### 清除聊天历史
```
DELETE /chat/history/:projectId
```

## 代码生成接口

### 生成代码
```
POST /generate/code
```

**请求体**:
```json
{
  "projectId": "proj_123",
  "requirement": "创建一个响应式的导航栏",
  "language": "html",
  "framework": "vanilla"
}
```

**响应**:
```json
{
  "files": [
    {
      "path": "navbar.html",
      "content": "<!DOCTYPE html>...",
      "language": "html"
    },
    {
      "path": "navbar.css",
      "content": ".navbar { ... }",
      "language": "css"
    }
  ],
  "previewUrl": "http://preview.example.com/proj_123"
}
```

## 错误响应

所有错误响应遵循以下格式：

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "错误描述",
    "details": {}
  }
}
```

### 常见错误码

- `400` - Bad Request: 请求参数错误
- `401` - Unauthorized: 未授权，需要登录
- `403` - Forbidden: 无权限访问
- `404` - Not Found: 资源不存在
- `429` - Too Many Requests: 请求过于频繁
- `500` - Internal Server Error: 服务器内部错误

## 速率限制

- 认证接口: 10 次/分钟
- 项目管理接口: 60 次/分钟
- 聊天接口: 30 次/分钟
- 代码生成接口: 20 次/分钟

## 分页

支持分页的接口使用以下查询参数：

- `page`: 页码（从 1 开始）
- `limit`: 每页数量（默认 20，最大 100）

响应包含分页信息：

```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```