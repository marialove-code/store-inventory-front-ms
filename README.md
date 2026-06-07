# 门店进销存管理系统 · 前端

基于 **React 18 + TypeScript + Vite 6 + Ant Design 5** 构建的 B 端进销存管理前端，对接 Spring Boot 后端，覆盖商品、库存、订单、RBAC、门店经营与 AI 辅助等完整业务链路。

📖 [项目总览](docs/项目总览.md) · [亮点功能](docs/README亮点.md) · [完整文档索引](#项目文档)

---

## 项目预览

> **截图上传说明（Gitee 推荐两种方式，任选其一）**
>
> **方式 A — 仓库内静态资源（推荐，链接稳定）**
> 1. 将截图保存到 `docs/images/` 目录，文件名与下表一致
> 2. 提交并 push 到 Gitee，README 会自动引用相对路径
>
> **方式 B — Gitee 图床**
> 1. 在 Gitee 打开本仓库 → 编辑 README → 粘贴截图或使用「上传图片」
> 2. 复制生成的 `https://foruda.gitee.com/images/...` 链接
> 3. 替换下方对应占位链接
>
> | 占位文件 | 建议截图内容 |
> |----------|--------------|
> | `docs/images/01-login.png` | 登录页全屏（含品牌视觉） |
> | `docs/images/02-dashboard.png` | 管理后台工作台 `/index` |
> | `docs/images/03-menu.png` | 侧边栏菜单全貌（展开各模块） |
> | `docs/images/04-shop-dashboard.png` | 门店总览 `/shop/dashboard` |
> | `docs/images/05-rbac-role.png` | 角色管理 / 权限分配弹窗（可选） |

### 登录页

![登录页](./docs/images/01-login.png)

### 管理后台工作台

![工作台](./docs/images/02-dashboard.png)

### 侧边栏菜单

![菜单](./docs/images/03-menu.png)

### 门店总览

![门店总览](./docs/images/04-shop-dashboard.png)

---

## 项目简介

本系统是一套 **门店进销存（采购-销售-库存）管理平台**，支持两种使用视角：

| 视角 | 目标用户 | 典型路由 |
|------|----------|----------|
| 管理后台 | 管理员、仓管、运营 | `/index`、`/goods/*`、`/stock/*`、`/order/*`、`/system/*` |
| 门店端 | 门店销售员 | `/shop/dashboard`、`/shop/records`、`/shop/products` |

**业务主线**：商品（分类 / 品牌 / 列表）→ 库存（列表 / 入库 / 出库 / 预警 / 流水）→ 订单（列表 / 发货 / 退款）

**规模概览**：32 个已注册页面 · 10 个功能域 · 24 个权限分组 · 17 个 API 模块

---

## 核心亮点

### 业务

- 商品主数据管理（分类树、品牌、CRUD、上下架、批量操作）+ AI 智能搜索
- 库存全链路（列表 / 入库 / 出库 / 预警 / 流水）+ 预警补货与 AI 补货建议
- 订单全流程（创建、支付、取消、收货、发货、退款审核）
- 管理后台工作台（指标卡片、销售趋势、待办、ECharts 分析图表）
- 门店经营总览、售卖记账、配件查询，适老化大字号 UI
- RBAC 用户/角色/权限/菜单 + 在线用户管控 + 登录/操作审计日志
- 系统监控（Redis / JVM 服务 / API 接口）
- AI SQL 助手、AI 运维助手、全局 AI 浮窗

### 技术

- JWT 双 Token 无感刷新 · Axios 统一封装 · Zustand 持久化
- 路由守卫 + 按钮级 `usePermission` 双层权限控制
- ECharts 可视化 · 明暗主题切换 · Framer Motion 登录动效
- Vite 代理 · Mock 开关 · Blob 文件导出

> 完整列表见 [docs/README亮点.md](docs/README亮点.md)

---

## 功能模块

| 模块 | 路由前缀 | 页面数 | 说明 |
|------|----------|--------|------|
| 总览（门店） | `/shop/dashboard` | 1 | 营收摘要、热销 TOP5、库存预警 |
| 首页（工作台） | `/index` | 1 | 管理后台首页仪表盘 |
| 系统管理 | `/system/*` | 7 | 用户 / 角色 / 权限 / 菜单 / 在线用户 / 日志 |
| 商品管理 | `/goods/*` | 3 | 商品列表 / 分类 / 品牌 |
| 库存管理 | `/stock/*` | 5 | 列表 / 入库 / 出库 / 预警 / 流水 |
| 订单管理 | `/order/*` | 3 | 订单列表 / 发货 / 退款 |
| 系统监控 | `/monitor/*` | 3 | Redis / 服务 / 接口监控 |
| 个人中心 | `/profile/*` | 3 | 个人主页 / 我的日志 |
| AI 工具 | `/ai/*` | 2 | AI SQL / AI 运维助手 |
| 认证 | `/login`、`/register` | 2 | 登录 / 注册 |

> 完整路由表见 [docs/03-页面路由清单.md](docs/03-页面路由清单.md)

---

## 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | React | ^18.3.1 |
| 语言 | TypeScript | ~5.7.3 |
| 构建 | Vite | ^6.0.11 |
| 路由 | React Router | ^6.30.0 |
| UI | Ant Design | ^5.24.8 |
| 状态 | Zustand | ^5.0.13 |
| 请求 | Axios | ^1.16.0 |
| 图表 | ECharts | ^6.1.0 |

---

## 快速开始

### 环境要求

- Node.js **18+**（推荐 20 LTS）
- 后端服务默认：`http://localhost:8080`

### 安装与运行

```bash
# 安装依赖
npm install

# 本地开发（http://localhost:5173）
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

### 环境变量

| 文件 | 说明 |
|------|------|
| `.env.development` | 开发环境 |
| `.env.production` | 生产环境 |

```env
# API 基础地址（需含 /api 前缀，与后端 context-path 一致）
VITE_API_BASE_URL=http://localhost:8080/api

# 是否启用部分模块 Mock（true / false）
VITE_USE_MOCK_DATA=true
```

---

## 目录结构

```
store-inventory-front/
├── docs/                  # 项目文档与截图（docs/images/）
├── public/                # 静态公共资源
├── src/
│   ├── api/               # Axios 封装 + 业务 API 模块
│   ├── components/        # 跨页面复用组件（ai / brand / common）
│   ├── constants/         # 权限码、主题等常量
│   ├── hooks/             # 全局 Hooks（usePermission 等）
│   ├── layouts/           # AdminLayout 后台布局
│   ├── router/            # AppRoutes + adminRoutes 路由表
│   ├── store/             # Zustand 全局状态
│   ├── utils/             # 工具函数（权限、下载、存储）
│   └── views/             # 业务页面 ★ 按域组织
│       ├── auth/          # 登录 / 注册
│       ├── dashboard/     # 工作台
│       ├── goods/         # 商品管理
│       ├── stock/         # 库存管理
│       ├── order/         # 订单管理
│       ├── system/        # 系统管理
│       ├── shop/          # 门店端
│       ├── monitor/       # 系统监控
│       ├── profile/       # 个人中心
│       └── ai/            # AI 工具
├── vite.config.ts
└── package.json
```

页面子目录约定：`index.tsx` + `hooks/useXxxPage.ts` + `components/`

> 完整目录说明见 [docs/01-前端目录结构.md](docs/01-前端目录结构.md)

---

## 认证与权限

```
用户 → 角色 → 权限（目录 / 菜单 / 按钮）
```

| 层级 | 实现 | 说明 |
|------|------|------|
| 菜单级 | 后端 `menuApi` 动态下发 | 控制侧边栏可见项 |
| 路由级 | `ProtectedRoute` + `permissionCode` | 防止 URL 越权 |
| 按钮级 | `usePermission` + `permissions.ts` | 控制操作按钮显隐 |

- 权限码格式：`{模块}:{资源}:{操作}`（如 `system:user:list`）
- 超管权限码：`*:*:*`
- 登录后默认首页按权限自动跳转（管理端 `/index` · 门店端 `/shop/dashboard`）

> 详见 [docs/04-RBAC权限设计.md](docs/04-RBAC权限设计.md)

---

## AI 功能

| 类型 | 位置 | 说明 |
|------|------|------|
| 独立页面 | `/ai/sql`、`/ai/ops` | AI SQL 助手 · AI 运维助手 |
| 全局浮窗 | `AdminLayout` 内嵌 | `AiChatFloat` 全后台可用 |
| 页面内嵌 | 商品列表 / 库存预警 / 工作台 | AI 搜索 · 补货建议 · 库存健康洞察 |

---

## 与后端协作规范

- 统一响应体：`{ code, message, data }`，成功码 `200`
- Token 过期码：`1102`，前端自动刷新或跳转登录
- 权限码与后端 RBAC 对齐，菜单 path 与 `adminRoutes` 保持一致
- 开发环境 Vite 代理：`/api` → 后端，`/upload` → 静态资源

---

## 项目文档

| 文档 | 说明 |
|------|------|
| [项目总览](docs/项目总览.md) | 系统定位、规模统计、AI 与 RBAC 概览 |
| [README 亮点](docs/README亮点.md) | 业务 / 技术 / 架构亮点清单 |
| [01-前端目录结构](docs/01-前端目录结构.md) | `src/` 目录树与各层职责 |
| [02-前端功能模块](docs/02-前端功能模块.md) | 各业务模块功能说明 |
| [03-页面路由清单](docs/03-页面路由清单.md) | 完整路由表与菜单映射 |
| [04-RBAC权限设计](docs/04-RBAC权限设计.md) | 权限模型与权限码清单 |
| [05-前端架构设计](docs/05-前端架构设计.md) | 分层架构、数据流、扩展指南 |

---

## 常用脚本

| 命令 | 功能 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产环境打包 |
| `npm run preview` | 预览打包产物 |

---

## 许可证

私有项目，仅供学习与毕设 / 作业使用。
