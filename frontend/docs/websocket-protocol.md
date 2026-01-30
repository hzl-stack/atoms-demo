# WebSocket 协议设计文档

## 概述

本文档描述了代码生成平台的 WebSocket 实时通信协议，用于支持多人协作、实时消息推送和状态同步。

## 连接信息

- **WebSocket URL**: `ws://localhost:3000`
- **协议**: Socket.IO
- **认证**: 通过连接参数传递 JWT token

## 连接建立

### 客户端连接

```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000', {
  auth: {
    token: 'jwt_token_here',
    userId: 'user_123',
    projectId: 'proj_123'
  }
});
```

### 连接事件

#### connect
连接成功建立

```javascript
socket.on('connect', () => {
  console.log('Connected to server');
});
```

#### disconnect
连接断开

```javascript
socket.on('disconnect', (reason) => {
  console.log('Disconnected:', reason);
});
```

#### connect_error
连接错误

```javascript
socket.on('connect_error', (error) => {
  console.error('Connection error:', error);
});
```

## 用户在线状态

### user:joined
用户加入项目

**服务端推送**:
```json
{
  "user": {
    "id": "user_456",
    "name": "李四",
    "status": "online",
    "joinedAt": "2026-01-30T16:00:00Z"
  }
}
```

**客户端监听**:
```javascript
socket.on('user:joined', (data) => {
  console.log('User joined:', data.user);
});
```

### user:left
用户离开项目

**服务端推送**:
```json
{
  "userId": "user_456",
  "leftAt": "2026-01-30T17:00:00Z"
}
```

**客户端监听**:
```javascript
socket.on('user:left', (data) => {
  console.log('User left:', data.userId);
});
```

### user:status
用户状态变化

**服务端推送**:
```json
{
  "userId": "user_456",
  "status": "idle",
  "timestamp": "2026-01-30T16:30:00Z"
}
```

**客户端监听**:
```javascript
socket.on('user:status', (data) => {
  console.log('User status changed:', data);
});
```

## 聊天消息

### message:send
发送消息

**客户端发送**:
```javascript
socket.emit('message:send', {
  message: '创建一个登录页面',
  projectId: 'proj_123'
});
```

### message:received
接收消息

**服务端推送**:
```json
{
  "id": "msg_123",
  "userId": "user_456",
  "userName": "李四",
  "message": "创建一个登录页面",
  "timestamp": "2026-01-30T16:00:00Z"
}
```

**客户端监听**:
```javascript
socket.on('message:received', (data) => {
  console.log('New message:', data);
});
```

### message:typing
用户正在输入

**客户端发送**:
```javascript
socket.emit('message:typing', {
  projectId: 'proj_123',
  isTyping: true
});
```

**服务端推送**:
```json
{
  "userId": "user_456",
  "userName": "李四",
  "isTyping": true
}
```

## 代码生成

### code:generating
代码生成中

**服务端推送**:
```json
{
  "projectId": "proj_123",
  "status": "generating",
  "progress": 30,
  "message": "正在生成 HTML 文件..."
}
```

**客户端监听**:
```javascript
socket.on('code:generating', (data) => {
  console.log('Code generation progress:', data.progress);
});
```

### code:generated
代码生成完成

**服务端推送**:
```json
{
  "projectId": "proj_123",
  "files": [
    {
      "path": "login.html",
      "content": "<!DOCTYPE html>...",
      "language": "html"
    }
  ],
  "previewUrl": "http://preview.example.com/proj_123",
  "timestamp": "2026-01-30T16:00:10Z"
}
```

**客户端监听**:
```javascript
socket.on('code:generated', (data) => {
  console.log('Code generated:', data.files);
});
```

### code:updated
代码更新

**服务端推送**:
```json
{
  "projectId": "proj_123",
  "file": {
    "path": "login.html",
    "content": "<!DOCTYPE html>...",
    "updatedBy": "user_456",
    "updatedAt": "2026-01-30T16:05:00Z"
  }
}
```

**客户端监听**:
```javascript
socket.on('code:updated', (data) => {
  console.log('Code updated:', data.file);
});
```

## 协作决策

### decision:request
发起决策请求

**客户端发送**:
```javascript
socket.emit('decision:request', {
  projectId: 'proj_123',
  title: '是否添加用户注册功能？',
  description: 'AI 建议添加用户注册功能，需要团队投票决定',
  options: ['approve', 'reject'],
  timeout: 300000 // 5 分钟
});
```

**服务端推送**:
```json
{
  "decisionId": "decision_123",
  "projectId": "proj_123",
  "title": "是否添加用户注册功能？",
  "description": "AI 建议添加用户注册功能，需要团队投票决定",
  "initiator": {
    "id": "user_123",
    "name": "张三"
  },
  "options": ["approve", "reject"],
  "votes": {},
  "expiresAt": "2026-01-30T16:10:00Z"
}
```

**客户端监听**:
```javascript
socket.on('decision:request', (data) => {
  console.log('New decision request:', data);
});
```

### decision:vote
投票

**客户端发送**:
```javascript
socket.emit('decision:vote', {
  decisionId: 'decision_123',
  vote: 'approve'
});
```

### decision:result
决策结果

**服务端推送**:
```json
{
  "decisionId": "decision_123",
  "result": "approved",
  "votes": {
    "approve": 2,
    "reject": 1
  },
  "voters": [
    {
      "userId": "user_123",
      "vote": "approve"
    },
    {
      "userId": "user_456",
      "vote": "approve"
    },
    {
      "userId": "user_789",
      "vote": "reject"
    }
  ],
  "completedAt": "2026-01-30T16:08:00Z"
}
```

**客户端监听**:
```javascript
socket.on('decision:result', (data) => {
  console.log('Decision result:', data.result);
});
```

## 文件协作

### file:lock
锁定文件（编辑中）

**客户端发送**:
```javascript
socket.emit('file:lock', {
  projectId: 'proj_123',
  filePath: 'login.html'
});
```

**服务端推送**:
```json
{
  "projectId": "proj_123",
  "filePath": "login.html",
  "lockedBy": {
    "id": "user_456",
    "name": "李四"
  },
  "lockedAt": "2026-01-30T16:00:00Z"
}
```

### file:unlock
解锁文件

**客户端发送**:
```javascript
socket.emit('file:unlock', {
  projectId: 'proj_123',
  filePath: 'login.html'
});
```

### file:cursor
光标位置同步

**客户端发送**:
```javascript
socket.emit('file:cursor', {
  projectId: 'proj_123',
  filePath: 'login.html',
  position: {
    line: 10,
    column: 5
  }
});
```

**服务端推送**:
```json
{
  "userId": "user_456",
  "userName": "李四",
  "filePath": "login.html",
  "position": {
    "line": 10,
    "column": 5
  }
}
```

## 错误处理

### error
错误事件

**服务端推送**:
```json
{
  "code": "ERROR_CODE",
  "message": "错误描述",
  "details": {}
}
```

**客户端监听**:
```javascript
socket.on('error', (error) => {
  console.error('Socket error:', error);
});
```

## 心跳机制

客户端和服务端通过 Socket.IO 内置的心跳机制保持连接活跃：

- **Ping Interval**: 25 秒
- **Ping Timeout**: 20 秒
- **自动重连**: 启用，最大重连次数 5 次

## 房间管理

每个项目对应一个 Socket.IO 房间，用户加入项目时自动加入对应房间：

```javascript
// 服务端
socket.join(`project:${projectId}`);

// 向房间内所有用户广播
io.to(`project:${projectId}`).emit('event', data);
```

## 安全考虑

1. **认证**: 所有连接必须通过 JWT token 认证
2. **授权**: 验证用户是否有权限访问项目
3. **速率限制**: 限制每个用户的消息发送频率
4. **数据验证**: 验证所有客户端发送的数据
5. **XSS 防护**: 对用户输入进行转义处理