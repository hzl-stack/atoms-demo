# 代码生成平台

这个项目是一个代码生成平台，能够将用户输入的自然语言，直接转换为一个可用的系统。

## 功能特点

1. **首页**：具有一个聊天窗口，用户可以在这里输入自己的需求
2. **聊天交互页面**：左右布局页面，左侧用户可以与AI进行聊天，沟通自己的需求；右侧为预览界面，具备内嵌浏览器
3. **团队管理**：支持多人实时协作，多人可以同时在一个项目中，对AI提出需求，然后可以最终做出决策，让AI进行实现

## 技术栈

### 前端
- React
- Next.js
- Tailwind CSS

### 后端
- Java
- Spring Boot
- Spring Security
- Spring AI Alibaba
- WebSocket

### 数据库
- PostgreSQL
- Redis

## 项目结构

```
atoms-demo/
├── frontend/           # 前端项目目录
│   ├── src/            # 源代码
│   │   ├── app/        # Next.js App Router
│   │   └── ...
│   └── ...
├── backend/            # 后端项目目录
│   ├── src/            # 源代码
│   │   ├── main/       # 主要代码
│   │   │   ├── java/com/atoms/demo/
│   │   │   │   ├── config/       # 配置类
│   │   │   │   ├── controller/   # API控制器
│   │   │   │   ├── dto/          # 数据传输对象
│   │   │   │   ├── exception/    # 异常处理
│   │   │   │   ├── model/        # 数据模型
│   │   │   │   ├── repository/   # 数据访问层
│   │   │   │   ├── security/     # 安全配置
│   │   │   │   ├── service/      # 业务逻辑层
│   │   │   │   ├── websocket/    # WebSocket相关
│   │   │   │   └── AtomsApplication.java # 应用入口
│   │   │   └── resources/        # 资源文件
│   │   └── test/                 # 测试代码
│   └── pom.xml                   # Maven配置
└── docker-compose.yml            # Docker Compose配置
```

## 运行项目

### 前提条件
- Docker 和 Docker Compose
- Node.js 18+
- Java 17+
- Maven 3.6+

### 启动数据库服务

```bash
docker-compose up -d
```

### 启动后端

```bash
cd backend
mvn spring-boot:run
```

### 启动前端

```bash
cd frontend
npm install
npm run dev
```

访问 http://localhost:3000 即可使用该平台。

## 高可用性和扩展性设计

1. 使用Spring Cloud Alibaba实现服务注册与发现
2. 数据库连接池优化
3. Redis用于缓存和会话管理
4. 可水平扩展的架构设计
5. 数据库索引优化

## 性能保障

1. 前端组件懒加载
2. 后端API响应时间监控
3. 数据库查询优化
4. 缓存策略实现
5. WebSocket连接优化