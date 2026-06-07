# 04 - RBAC 权限设计

> **项目**：store-inventory-front  
> **模型**：基于角色的访问控制（Role-Based Access Control）  
> **说明**：本文档以**菜单 / 页面级**权限为主（与侧边栏目录树一致）；按钮级权限码在 `constants/permissions.ts` 中统一定义，供页面 Hook 按需控制操作按钮显隐。

---

## 1. 权限模型概览

```
用户 (User)
  └── 绑定多个角色 (Role)
        └── 每个角色拥有若干权限 (Permission)
              ├── 目录权限（菜单分组，如「系统管理」）
              ├── 菜单权限（页面访问，如 system:user:list）
              └── 按钮权限（操作控制，如 system:user:edit）
```

**数据流**：

1. 用户登录 → 后端返回 `permissions[]` 与 `roles[]`
2. 前端 `normalizePermissions()` 规范化权限码（含等价映射）
3. 写入 `auth.store`（Zustand + localStorage 持久化）
4. 路由守卫 / 菜单渲染 / 按钮显隐均读取同一权限源

---

## 2. 权限码命名规范

格式：`{模块}:{资源}:{操作}`

| 段 | 含义 | 示例 |
|----|------|------|
| 模块 | 业务域前缀 | `system`、`goods`、`inventory`、`order`、`monitor`、`shop` |
| 资源 | 具体功能实体 | `user`、`role`、`product`、`stock`、`delivery` |
| 操作 | 动作类型 | `list`（页面访问）、`add`、`edit`、`delete`、`export` |

**特殊权限码**：

| 权限码 | 含义 |
|--------|------|
| `*:*:*` | 超级管理员，拥有全部权限 |

---

## 3. 页面级权限清单（菜单访问控制）

以下权限码与 `adminRoutes.tsx` 中 `permissionCode` 字段一一对应，控制**能否进入该页面**。

### 3.1 系统管理

| 页面 | 路由 | 权限码 |
|------|------|--------|
| 用户管理 | `/system/user` | `system:user:list` |
| 角色管理 | `/system/role` | `system:role:list` |
| 权限管理 | `/system/permission` | `system:permission:list` |
| 菜单管理 | `/system/menu` | `system:menu:list` |
| 在线用户 | `/system/online` | —（登录即可，按钮级见下节） |
| 登录日志 | `/system/loginlog` | `system:loginlog:list` |
| 操作日志 | `/system/operlog` | `system:operlog:list` |

### 3.2 商品管理

| 页面 | 路由 | 权限码 |
|------|------|--------|
| 商品列表 | `/goods/product/list` | `goods:product:list` |
| 商品分类 | `/goods/category` | `goods:category:list` |
| 商品品牌 | `/goods/brand` | `goods:brand:list` |

### 3.3 库存管理

| 页面 | 路由 | 权限码 |
|------|------|--------|
| 库存列表 | `/stock/list` | `inventory:stock:list` |
| 入库管理 | `/stock/in` | `inventory:stockin:list` |
| 出库管理 | `/stock/out` | `inventory:stockout:list` |
| 库存预警 | `/stock/warn` | `inventory:warn:list` |
| 库存流水 | `/stock/flow` | `inventory:flow:list` |

### 3.4 订单管理

| 页面 | 路由 | 权限码 |
|------|------|--------|
| 订单列表 | `/order/list` | `order:info:list` |
| 发货管理 | `/order/delivery` | `order:delivery:list` |
| 退款管理 | `/order/refund` | `order:refund:list` |

### 3.5 系统监控

| 页面 | 路由 | 权限码 |
|------|------|--------|
| Redis 监控 | `/monitor/redis` | `monitor:redis:view` |
| 服务监控 | `/monitor/server` | `monitor:server:view` |
| 接口监控 | `/monitor/api` | `monitor:api:list` |

### 3.6 门店端

| 页面 | 路由 | 权限码 |
|------|------|--------|
| 总览 | `/shop/dashboard` | `shop:view` |
| 售卖信息 | `/shop/records` | `shop:sale:list` |
| 配件信息 | `/shop/products` | `shop:product:list` |

### 3.7 无独立页面权限码

| 页面 | 路由 | 说明 |
|------|------|------|
| 工作台 | `/index` | 登录即可访问 |
| 个人中心 | `/profile/*` | 登录即可访问 |
| AI 工具 | `/ai/*` | 登录即可访问（可按需在后端补充权限码） |

---

## 4. 按钮级权限参考（操作控制）

按钮级权限不在侧边栏展示，由各页面 Hook 通过 `usePermission()` 控制 UI 显隐。  
完整枚举见 `src/constants/permissions.ts`，以下为各模块摘要：

### 4.1 系统管理

| 模块 | 按钮权限码 | 操作 |
|------|------------|------|
| 用户 | `system:user:edit` / `delete` / `batchDelete` / `assign` / `resetPwd` / `changeStatus` | 编辑、删除、批量删除、分配角色、重置密码、启停 |
| 角色 | `system:role:add` / `edit` / `delete` / `batchDelete` / `assign` / `changeStatus` | 新增、编辑、删除、批量删除、分配权限、启停 |
| 权限 | `system:permission:add` / `edit` / `delete` / `changeStatus` | 新增、编辑、删除、启停 |
| 菜单 | `system:menu:add` / `edit` / `delete` / `changeStatus` | 新增、编辑、删除、启停 |
| 在线用户 | `system:online:list` / `forceLogout` / `redis:list` / `redis:delete` | 列表、强制下线、Redis 查看/删除 |
| 登录日志 | `system:loginlog:export` / `clear` | 导出、清空 |
| 操作日志 | `system:operlog:export` | 导出 |

### 4.2 商品 / 库存 / 订单

| 模块 | 典型按钮权限码 |
|------|----------------|
| 商品分类 | `goods:category:add/edit/delete/batchDelete/changeStatus/batchStatus` |
| 商品品牌 | `goods:brand:add/edit/delete/batchDelete/changeStatus` |
| 商品列表 | `goods:product:add/edit/delete/batchDelete/changeShelf/batchShelf/import/export` |
| 库存列表 | `inventory:stock:edit` |
| 入库 | `inventory:stockin:add` |
| 出库 | `inventory:stockout:add` |
| 库存预警 | `inventory:warn:edit/receipt` |
| 库存流水 | `inventory:flow:export` |
| 订单列表 | `order:info:add/pay/cancel/receive` |
| 发货 | `order:delivery:delivery` |
| 退款 | `order:refund:apply/approve/reject` |

### 4.3 门店

| 权限码 | 说明 |
|--------|------|
| `shop:manage` | 门店管理聚合权限，前端自动展开为 `shop:view` + `shop:product:list` + `shop:sale:list` |

---

## 5. 前端权限实现架构

```mermaid
flowchart LR
    A[登录 API] --> B[normalizePermissions]
    B --> C[auth.store permissions]
    C --> D[ProtectedRoute 路由守卫]
    C --> E[AdminLayout 动态菜单]
    C --> F[usePermission Hook]
    F --> G[页面按钮显隐]
    D --> H{有 permissionCode?}
    H -->|是| I[hasPermission 校验]
    H -->|否| J[仅校验 Token]
    I -->|通过| K[渲染页面]
    I -->|拒绝| L[NoPermissionPage]
```

### 5.1 核心文件

| 文件 | 职责 |
|------|------|
| `constants/permissions.ts` | 权限码常量枚举，避免魔法字符串 |
| `utils/permission/index.ts` | `hasPermission`、`normalizePermissions` |
| `utils/permission/resolveDefaultHomePath.ts` | 登录后默认落地页 |
| `hooks/common/usePermission.ts` | 组件内权限判断 Hook |
| `components/common/permission/ProtectedRoute.tsx` | 路由守卫（Token + 权限码） |
| `components/common/permission/NoPermissionPage.tsx` | 无权限提示页 |
| `components/common/permission/DefaultHomeRedirect.tsx` | 根路径智能跳转 |
| `store/modules/auth.store.ts` | 权限列表持久化存储 |

### 5.2 路由守卫逻辑

```typescript
// ProtectedRoute 伪代码
if (!token) → Navigate('/login')
if (permissionCode && !hasPermission(permissions, permissionCode)) → NoPermissionPage
return children
```

**双层守卫**：
1. `AdminLayout` 外层：`ProtectedRoute`（仅校验登录态）
2. 各子路由：`ProtectedRoute permissionCode={...}`（校验页面权限）

### 5.3 按钮级控制模式

各页面 Hook 统一模式（以角色管理为例）：

```typescript
const canList = usePermission(PERMISSIONS.ROLE.LIST);
const canAdd = usePermission(PERMISSIONS.ROLE.ADD);
const canEdit = usePermission(PERMISSIONS.ROLE.EDIT);
// ... 传递给 Toolbar / Table 控制按钮 disabled 或 hidden
```

---

## 6. 权限等价映射

后端与前端权限码可能存在差异，`normalizePermissions` 做以下兼容：

| 前端权限码 | 后端等价码 |
|------------|------------|
| `shop:product:list` | `shop:products:list` |
| `shop:sale:list` | `shop:sales:list`、`shop:sales:add` |
| `shop:manage` | 自动展开 → `shop:view`、`shop:product:list`、`shop:sale:list` |

---

## 7. 动态菜单与权限的关系

| 层级 | 控制方 | 说明 |
|------|--------|------|
| 菜单可见性 | 后端 | `menuApi` 返回当前用户可见菜单树，已按角色过滤 |
| 路由可达性 | 前端 | `adminRoutes.permissionCode` + `ProtectedRoute` 二次校验 |
| 按钮可见性 | 前端 | `usePermission` + `PERMISSIONS` 常量 |

**设计意图**：菜单隐藏不等于路由安全，前端路由守卫防止直接 URL 访问越权。

---

## 8. 角色与默认首页策略

| 用户类型 | 典型权限前缀 | 默认首页 |
|----------|--------------|----------|
| 超级管理员 | `*:*:*` | `/index` |
| 后台管理员 | `system:`、`goods:`、`inventory:`、`order:` | `/index` 或首个有权限页 |
| 门店销售员 | 仅 `shop:*` | `/shop/dashboard` |
| 无业务权限 | — | `/profile/info` |

---

## 9. 安全注意事项

1. **前端权限仅为 UX 层**：所有写操作必须在后端再次校验权限，前端控制不可替代 API 鉴权。
2. **Token 存储**：当前使用 `sessionStorage` 存 Token，关闭浏览器即失效。
3. **权限刷新**：角色变更后需重新登录或调用权限刷新接口（当前为登录时一次性加载）。
4. **超管兜底**：`*:*:*` 在 `hasPermission` 中直接返回 `true`，开发/运维账号需谨慎分配。

---

*文档版本：v1.0 · 生成日期：2026-06-07*
