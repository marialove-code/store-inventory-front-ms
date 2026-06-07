# README 亮点功能

> 基于当前前端代码扫描整理，仅列真实已实现功能，可用于 Gitee README 展示。

---

## 业务亮点

- **商品主数据管理**：分类树、品牌、商品 CRUD，支持上下架与批量删除/上下架。
- **商品 AI 智能搜索**：自然语言解析筛选条件，自动填充搜索表单（`AiProductSearchBar`）。
- **库存全链路**：库存列表、入库单、出库单、低库存预警、库存流水查询。
- **库存预警补货**：支持调整预警阈值、跳转入库页补货，并提供 AI 补货建议面板。
- **库存流水导出**：支持按条件导出 Excel（`stockFlowApi.export`）。
- **订单全流程**：创建、支付、取消、确认收货，及发货管理、退款审核。
- **管理后台工作台**：核心指标卡片、销售趋势（7/30/90 天）、待办事项、品类库存与热销分析。
- **工作台 AI 洞察**：AI 库存健康卡片展示库存风险摘要（`AiInventoryHealthCard`）。
- **门店经营总览**：今日/月/季/年营收、热销 TOP5 图表、低库存预警列表。
- **门店售卖记账**：配件开单销售、历史记录查询、今日/本月营收统计。
- **门店配件信息**：门店视角配件库存查询与展示。
- **门店适老化 UI**：大字号、大按钮、高对比度样式，面向一线门店操作（`shop-elder-home`）。
- **RBAC 体系**：用户、角色、权限、菜单四类系统管理，角色树形分配权限。
- **用户运维**：分配角色、重置密码、批量删除、账号启停。
- **在线用户管控**：在线会话列表、强制下线、Redis 信息面板与 Key 删除。
- **审计日志**：登录日志与操作日志分页查询，支持 Excel 导出（登录日志可清空）。
- **系统监控**：Redis 信息、JVM/服务器指标、API 调用统计三类监控页。
- **AI SQL 助手**：自然语言输入，展示 SQL 生成结果与数据表格。
- **AI 运维助手**：运维日志列表 + AI 分析解读面板。
- **全局 AI 浮窗**：后台任意页面可唤起 AI 对话助手（Mock 演示）。
- **个人中心**：个人信息编辑、圆形头像裁剪上传、个人视角登录/操作日志。

---

## 技术亮点

- **React 18 + TypeScript 5.7 + Vite 6**：现代 SPA 工程化开发体验。
- **Ant Design 5 + 中文语言包**：企业级 UI 组件与表单/表格/Modal 体系。
- **Zustand 持久化**：用户权限、主题模式等全局状态 localStorage 持久化。
- **JWT 双 Token 无感刷新**：AccessToken 过期自动排队刷新，失败跳转登录。
- **Axios 统一封装**：`Result<T>` 业务码解包、Token 注入、错误防重复提示（`notifyApiError`）。
- **ECharts 6 可视化**：工作台、门店看板、监控模块图表，适配明暗主题。
- **Framer Motion 动效**：登录/注册页品牌视觉与背景动画。
- **antd-img-crop 头像裁剪**：顶栏个人资料弹窗支持圆形裁剪上传。
- **Blob 文件导出**：登录日志、操作日志、库存流水等支持后端文件流下载。
- **Vite 开发代理**：`/api` 转发后端，`/upload` 静态资源路径 rewrite。
- **Mock 开关**：`VITE_USE_MOCK_DATA` 在请求拦截层按需走 Mock 解析器。
- **usePermission Hook**：页面内按钮级权限判断，与 `permissions.ts` 常量联动。
- **路径别名 `@/`**：统一 import 路径，降低跨层引用成本。

---

## 架构亮点

- **页面驱动结构**：各业务页统一 `index.tsx + hooks/ + components/` 组织方式。
- **API 与页面对齐**：`api/modules/*` 按 goods/stock/order/system 等业务域拆分。
- **集中式路由表**：`adminRoutes.tsx` 维护 path、title、组件、permissionCode 映射。
- **双层路由守卫**：AdminLayout 校验登录，子路由按 permissionCode 校验页面权限。
- **后端动态菜单**：`menuApi.getAll()` 拉取菜单树，前端 path 别名兼容旧路径。
- **三层 RBAC 控制**：菜单可见（后端）+ 路由可达（ProtectedRoute）+ 按钮可操作（usePermission）。
- **权限码规范化**：`normalizePermissions` 处理超管、门店聚合权限及前后端等价码。
- **智能默认首页**：`resolveDefaultHomePath` 按权限区分管理端 `/index` 与门店端 `/shop/dashboard`。
- **双端一套代码**：管理后台（goods/stock/order）与门店端（shop/*）共用布局与权限体系。
- **明暗主题切换**：`ThemeProvider` + Zustand + Ant Design Algorithm 全局一致。
- **Context 解耦布局状态**：`LoginUserContext`、`ProfileModalContext` 传递用户与弹窗状态。
- **域内 shared 复用**：order/shared、monitor/shared、shop/shared 等抽取公共常量与组件。

---

*文档版本：v1.0 · 生成日期：2026-06-07*
