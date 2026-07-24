# 门店简易记账 · 前端（微服务学习仓）

> ⚠️ **本目录是微服务联调学习副本（`store-inventory-front-ms`）**  
> - 从单体标签 **v2.0.0** 检出，分支 `ms/dev`  
> - **不要**与家里在用的单体仓 `store-inventory-front` / GitHub `store-inventory-front-mono` 混用、误推  
> - 联调时指向微服务后端端口（Gateway / 多服务），与单体 8080 分开  

仓库：Gitee [store-inventory-front-ms](https://gitee.com/maria_love/store-inventory-front-ms) · GitHub [store-inventory-front-ms](https://github.com/marialove-code/store-inventory-front-ms)  
来源：单体 [store-inventory-front](https://gitee.com/maria_love/store-inventory-front) v2.0.0

> **MS 学习线** · 分支 `ms/dev` · 当前标签 **v3.0.0**（业务拆分完成；基线来自单体 v2.0.0）

![Version](https://img.shields.io/badge/version-v3.0.0-orange)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Ant Design](https://img.shields.io/badge/Ant%20Design-5-0170FE?logo=antdesign&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-764ABC)
![Axios](https://img.shields.io/badge/Axios-JWT%20%2B%201102-5A29E4?logo=axios&logoColor=white)
![ECharts](https://img.shields.io/badge/ECharts-6-AA344D)
![License](https://img.shields.io/badge/License-Apache%202.0-green)

---

## 功能截图

| 登录页 | 门店开单（项目初心） | 首页 / 工作台 |
|:---:|:---:|:---:|
| ![登录页](docs/images/login.png) | ![门店开单](docs/images/shop-sale.png) | ![主页看板](docs/images/dashboard.png) |

---

## 能做什么

1. **门店开单** — 选配件、记一笔售卖，替代手工账本（`/shop/records`）
2. **门店总览** — 按年看销售趋势、流水汇总（`/shop/dashboard`）
3. **工作台看板** — 全局指标与图表（`/index`）
4. **商品 & 库存** — 分类、品牌、商品、入库出库、预警、流水
5. **订单履约** — 下单、支付、发货、退款全流程页面
6. **权限菜单** — 登录后按角色拉动态侧边栏，按钮按权限码显隐
7. **系统 & 监控** — 用户/角色/菜单、日志、Redis/服务器/接口监控
8. **AI 辅助（v2）** — 客服、智搜、补货、SQL/运维助手、看板洞察与预测

---

## 配套后端（微服务）

联调仓库：`store-inventory-backend-ms`（分支 `ms/dev`）。  
开发时 `VITE_API_BASE_URL=/api`，由 **Vite 按路径代理**到四个服务（见 `vite.config.ts`）：

| 路径前缀 | 服务 | 端口 |
|----------|------|------|
| `/api/inventory` | inventory-service | 8082 |
| `/api/order` | order-service | 8083 |
| `/api/ai` | ai-service | 8084 |
| `/api`（其余） | platform-service | 8081 |

建议启动顺序：库存 → 平台 → 订单 → AI；并配置 `DB_PWD`、`REDIS_PWD`。

家里在用的单体仍是 `store-inventory-front` + `8080`，**不要混用**。

---

## 快速启动

**环境：** Node **18+**，包管理器 `npm` 或 `pnpm`

```bash
# 1. 克隆
git clone https://gitee.com/maria_love/store-inventory-front.git
cd store-inventory-front

# 2. 安装依赖
npm install

# 3. 环境变量（复制示例后按需改）
# Linux / macOS:  cp .env.example .env.development
# Windows:       copy .env.example .env.development

# 4. 启动开发服务
npm run dev
```

浏览器默认打开 **http://localhost:5173**（Vite 端口可在 `vite.config.ts` 修改）。

本地开发时 `vite.config.ts` 已配置 `/api` 代理到 `8080`，一般只要后端起来就能联调。

**构建预览：**

```bash
npm run build
npm run preview
```

---

## 项目文档

| 文档 | 说明 |
|------|------|
| [前端架构设计](docs/前端架构设计.md) | 技术栈与分层，一眼看懂代码怎么组织 |
| [页面模块说明](docs/页面模块说明.md) | 菜单 / 路由 ↔ 页面 ↔ `views` 目录 |
| [前端目录结构](docs/前端目录结构.md) | `src/` 各文件夹干什么 |
| [前端权限说明](docs/前端权限说明.md) | Token、路由守卫、动态菜单、按钮权限 |
| [前后端联调说明](docs/前后端联调说明.md) | 请求格式、状态码、`.env` 配置 |
| [业务流转图](docs/业务流转图.md) | 进销存整体数据流（配图） |
| [RBAC 权限设计](docs/RBAC权限设计.md) | 权限模型与前后端分工（配图） |
| [进销存业务流程说明](docs/进销存业务流程说明.md) | 商品 / 库存 / 订单操作步骤（文字版） |

---

## 技术点（做了什么）

| 点 | 实现 |
|----|------|
| 路由守卫 | `ProtectedRoute` 校验登录 + 页面级 `permissionCode` |
| 动态菜单 | 登录后 `GET /system/menu/all`，侧边栏按 RBAC 渲染 |
| 请求封装 | `src/api/request.ts`：Bearer Token、**1102** 自动刷新、业务错误统一提示 |
| 按钮权限 | `usePermission('xxx:yyy:zzz')` 控制按钮 / 操作区显隐 |
| 页面联调 | `src/api/modules/*` 按业务模块对接 REST API |

---

## Star / Issue / 更新记录

觉得有用欢迎 **Star**；有问题或建议请提 **Issue**。

- 更新记录：[CHANGELOG.md](CHANGELOG.md)
- 开源协议：[Apache License 2.0](LICENSE)
