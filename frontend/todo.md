# 代码生成平台开发计划

## 设计指南

### 设计参考
- **GitHub Copilot**: 简洁的聊天界面，深色主题
- **Vercel v0**: 现代化的代码生成UI，左右分栏布局
- **风格**: 现代极简主义 + 深色模式 + 科技感

### 色彩方案
- Primary: #0F172A (深蓝黑 - 背景)
- Secondary: #1E293B (石板灰 - 卡片/区块)
- Accent: #3B82F6 (科技蓝 - CTA和高亮)
- Success: #10B981 (翠绿 - 成功状态)
- Text: #F8FAFC (白色), #94A3B8 (浅灰 - 次要文本)

### 字体排版
- Heading1: Inter font-weight 700 (40px)
- Heading2: Inter font-weight 600 (32px)
- Heading3: Inter font-weight 600 (24px)
- Body/Normal: Inter font-weight 400 (14px)
- Body/Emphasis: Inter font-weight 600 (14px)
- Code: JetBrains Mono font-weight 400 (13px)

### 关键组件样式
- **按钮**: 蓝色背景(#3B82F6)，白色文字，8px圆角，悬停：亮度提升10%
- **卡片**: 深石板灰(#1E293B)，1px边框(#334155)，12px圆角
- **输入框**: 深色输入框带底部边框，聚焦：蓝色强调

### 布局与间距
- 首页Hero区域：全视口高度，居中对齐
- 聊天界面：左侧40%宽度，右侧60%宽度，16px间隙
- 区块内边距：64px垂直
- 卡片悬停：提升4px，平滑阴影，200ms过渡

### 需要生成的图像
1. **hero-ai-coding.jpg** - AI代码生成概念图，深色科技感，代码流动效果 (Style: photorealistic, dark tech mood)
2. **feature-collaboration.jpg** - 团队协作场景，多人在线工作 (Style: photorealistic, modern office)
3. **feature-realtime.jpg** - 实时预览界面，代码即时生成 (Style: photorealistic, screen capture style)
4. **logo-icon.png** - 平台Logo图标，简约科技风 (Style: vector-style, transparent background)

---

## 开发任务

### 1. 项目初始化与架构设计
- 初始化shadcn-ui模板
- 安装必要依赖(React Router, Zustand状态管理, Socket.io客户端)
- 创建项目基础目录结构
- 编写架构设计文档(architecture.md)

### 2. 核心页面开发
**文件列表**:
- `src/pages/HomePage.tsx` - 首页，包含Hero区域和功能介绍
- `src/pages/ChatPage.tsx` - 聊天交互主页面
- `src/pages/ProjectsPage.tsx` - 项目管理页面
- `src/pages/TeamPage.tsx` - 团队协作管理页面

### 3. 核心组件开发
**文件列表**:
- `src/components/ChatWindow.tsx` - 聊天窗口组件
- `src/components/MessageList.tsx` - 消息列表组件
- `src/components/PreviewPanel.tsx` - 预览面板组件(iframe)
- `src/components/CollaborationBar.tsx` - 协作状态栏
- `src/components/ProjectCard.tsx` - 项目卡片组件
- `src/components/MemberList.tsx` - 成员列表组件

### 4. 状态管理
**文件列表**:
- `src/store/chatStore.ts` - 聊天状态管理
- `src/store/projectStore.ts` - 项目状态管理
- `src/store/userStore.ts` - 用户状态管理
- `src/store/collaborationStore.ts` - 协作状态管理

### 5. API服务层
**文件列表**:
- `src/services/api.ts` - API基础配置
- `src/services/chatService.ts` - 聊天相关API
- `src/services/projectService.ts` - 项目相关API
- `src/services/websocketService.ts` - WebSocket实时通信

### 6. 路由配置
**文件列表**:
- `src/App.tsx` - 主应用组件，配置路由
- `src/routes/index.tsx` - 路由配置文件

### 7. 后端API文档
**文件列表**:
- `docs/api-design.md` - RESTful API接口设计文档
- `docs/websocket-protocol.md` - WebSocket协议设计文档
- `docs/database-schema.md` - 数据库表结构设计

### 8. 部署配置
**文件列表**:
- `Dockerfile` - Docker容器配置
- `docker-compose.yml` - Docker Compose编排配置
- `.env.example` - 环境变量示例文件