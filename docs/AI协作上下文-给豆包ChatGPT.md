# 门店进销存 SCM 项目 — AI 协作上下文（豆包 / ChatGPT / Cursor 通用）

> 每次让 AI **生成后端代码** 时：先贴本文「一、固定上下文」+「二、本次任务」+「三、参考类全文」。  
> 每次让 **Cursor** 生成前端时：说明「遵守本仓库现有结构，参考 `views/goods/product`」。

---

## 一、固定上下文（长期不变，建议全文粘贴）

### 1. 项目是什么

- **名称**：家庭门店进销存 / 电商后台 SCM（store-inventory）
- **目标用户**：实体店管理员、总部运营；后期可扩展商城前台
- **当前阶段**：Spring Boot **单体** + React 管理台；部分页面仍为 **mock**，逐步对接真实接口
- **你的角色**：定需求、定表字段、定接口路径与 JSON 格式；AI 生成样板代码；你负责编译、联调、验收

### 2. 技术栈（与简历一致）

| 层级 | 技术 |
|------|------|
| 前端 | React 18 + TypeScript + Vite 6 + Ant Design 5 + React Router 6 + Zustand + Axios + ECharts |
| 后端 | Java 8+ / **Spring Boot 单体** + MyBatis 或 MyBatis-Plus + MySQL + Redis（按需） |
| 认证 | JWT，`Authorization: Bearer {token}`，另支持 refreshToken |
| 文档 | Swagger / Knife4j（推荐） |
| 仓库 | 前端 Gitee：`store-inventory-front`；后端独立 IDEA 工程 |

### 3. 前后端联调地址

- 前端开发：`http://localhost:5173`
- 后端默认：`http://localhost:8080`
- **统一上下文路径**：`/api`（前端 `baseURL` = `http://localhost:8080/api`）
- 接口路径规则：前端写的路径 **不含** `/api` 前缀，例如 `GET /goods/product/list` 实际请求为 `http://localhost:8080/api/goods/product/list`

### 4. 统一返回体（必须严格遵守）

前端已按此结构解析，**禁止**再包一层或使用 `success`/`msg` 等其他风格。

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

| code | 含义 |
|------|------|
| 200 | 成功 |
| 1102 | Token 过期（前端会尝试 refresh） |
| 其他 | 业务失败，`message` 给用户提示 |
| HTTP 401 | 未登录 / 登录失效，前端跳转登录页 |

**分页列表** 放在 `data` 里，字段名必须为：

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "records": [],
    "total": 0,
    "current": 1,
    "size": 10
  }
}
```

- 请求分页参数：`pageNum`、`pageSize`（从 1 开始）
- 列表排序（如有）：`sortField`、`sortOrder`（`asc` / `desc`）

### 5. JSON 字段命名

- **一律小驼峰**（与前端 TypeScript 一致）：`userName`、`loginTime`、`pageNum`
- 主键 `id`：前端多用 **string**（雪花 ID 转字符串亦可）
- 时间格式：`yyyy-MM-dd HH:mm:ss`（字符串）
- 状态类：可用数字（如登录状态 `1` 成功 `0` 失败）或字符串，**前后端约定后写进接口说明**

### 6. 全局异常与校验（后端必须实现）

- `@RestControllerAdvice` 全局异常处理
- 参数校验失败 → 统一 `code` + `message`，不要堆栈返回给前端
- 业务异常 → 自定义 `BusinessException(code, message)`
- 未捕获异常 → 记录日志，返回友好 `message`
- 与 Spring Security / 拦截器配合：无权限返回明确 `message`（前端可能映射 403）

### 7. 认证与权限（概要）

- 登录接口返回 `token`、`refreshToken`（字段名与前端 `TokenService` 一致）
- 除登录/注册外，接口需带 Bearer Token
- 按钮级权限码格式：`模块:资源:操作`，例如：
  - `system:user:list`
  - `goods:product:list`
  - `stock:warn:list`
- 超级管理员权限：`*:*:*`
- 菜单由后端 `/system/menu/all` 下发，前端根据 `path` 跳转（如 `system/loginlog`、`goods/product/list`）

### 8. 推荐后端包结构（单体，可按你 IDEA 微调）

```
com.store.inventory
├── StoreInventoryApplication.java
├── common
│   ├── result/Result.java          // code, message, data
│   ├── result/PageResult.java      // records, total, current, size
│   ├── exception/BusinessException.java
│   └── exception/GlobalExceptionHandler.java
├── config          // Security, Cors, MyBatis, Swagger
├── system          // 用户、角色、菜单、权限、在线用户、登录日志、操作日志
├── goods           // 分类、品牌、商品
├── stock           // 库存、入库、出库、预警、流水
├── order           // 订单、发货、退款
└── monitor         // Redis、服务器、接口监控
```

每层建议：`controller` → `service` / `impl` → `mapper` → `entity` + `dto`（入参）+ `vo`（出参）。

### 9. 前端已有模块与 API 路径（后端需对齐）

| 模块 | 典型路径前缀 |
|------|----------------|
| 认证 | `/auth/login`、`/auth/register`、`/auth/current` |
| 用户 | `/system/user/...` |
| 角色 | `/system/role/...` |
| 菜单 | `/system/menu/...` |
| 在线用户 | `/system/online/...` |
| 登录日志 | `GET /system/login/log/list`、`GET .../export`、`DELETE .../clear` |
| 操作日志 | `GET /system/operate/log/list`、`GET .../export` |
| 商品 | `/goods/product/...`、`/goods/category/...`、`/goods/brand/...` |
| 库存 | `/stock/list/...`、`/stock/receipt/...`、`/stock/outbound/...`、`/stock/warn/...`、`/stock/flow/...` |
| 订单 | `/order/list/...`、`/order/delivery/...`、`/order/refund/...` |
| 监控 | `/monitor/redis/...`、`/monitor/server/...`、`/monitor/api/...` |

具体字段以 `store-inventory-front/src/api/modules/*.ts` 与 `src/api/types/*.ts` 为准。

### 10. 给 AI 的硬性要求（每次生成后端都带上）

1. **先阅读我提供的「参考 Controller/Service」**，包名、注解、返回类型、分页写法与参考完全一致。  
2. **只实现本次列出的接口**，不要擅自加无关接口。  
3. 出参字段名与我的「字段清单」**逐字一致**。  
4. 列表必须返回 `PageResult` 结构（见上文）。  
5. 提供：**Entity 表映射、Mapper XML（如用 MyBatis）、Controller、Service、必要 DTO**。  
6. 提供：**建表 SQL（MySQL 8）** 与 **Swagger 注解**。  
7. 不要使用已废弃 API；不要引入与项目无关的中间件。  
8. 代码注释用**中文**，简洁说明业务含义即可。

---

## 二、本次任务模板（每次复制后填写）

```text
【本次模块名称】
例如：系统管理 - 登录日志

【业务说明】
1～3 句话：谁用、干什么、特殊规则。

【建表 SQL 或表名】
（粘贴 CREATE TABLE 或说明沿用哪张表）

【字段清单】
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| userName | varchar | 是 | 用户账号 |

【接口清单】
1. GET /system/login/log/list
   - 入参：userName, nickName, loginIp, loginStatus, beginTime, endTime, pageNum, pageSize
   - 出参：PageResult<LoginLogVO>
2. ...

【参考文件】
（粘贴现有模块的 Controller + Service 接口全文，例如用户列表）

【不要做的事】
- 不要改统一返回体结构
- 不要改其他模块代码
```

---

## 三、示例：登录日志（已与前端 types 对齐）

前端文件：`src/api/types/loginLog.ts`、`src/api/modules/loginLog.ts`

**列表项字段（VO）**

| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | 主键 |
| userName | string | 账号 |
| nickName | string | 昵称 |
| loginIp | string | 登录 IP |
| loginAddress | string | 登录地点 |
| deviceInfo | string | 浏览器/设备 |
| loginStatus | int | 1 成功，0 失败 |
| failReason | string | 失败原因，成功可为空 |
| loginTime | string | 登录时间 |
| abnormal | boolean | 是否异常登录（可选，后端规则计算） |

**查询入参**：userName, nickName, loginIp, loginStatus, beginTime, endTime, pageNum, pageSize

---

## 四、示例：操作日志（已与前端 types 对齐）

前端文件：`src/api/types/operLog.ts`、`src/api/modules/operLog.ts`

**列表项字段（VO）**

| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | 主键 |
| userName | string | 账号 |
| nickName | string | 昵称 |
| module | string | 商品管理/库存管理/订单管理/系统管理 |
| operateType | string | 新增/修改/删除/查询/导出 |
| requestUrl | string | 请求路径 |
| requestMethod | string | GET/POST/PUT/DELETE |
| operateStatus | int | 1 成功，0 失败 |
| costTime | long | 耗时毫秒 |
| operateIp | string | 操作 IP |
| operateTime | string | 操作时间 |
| requestParams | string | 请求参数 JSON 字符串（详情用） |
| responseMsg | string | 响应说明（详情用） |

**接口**：`GET /system/operate/log/list`、`GET /system/operate/log/export`

---

## 五、给 Cursor 的前端提示词模板（简短）

```text
在 store-inventory-front 仓库中开发，遵守：
1. 不修改已有权限常量逻辑、不删旧代码；路由只在 adminRoutes 末尾追加。
2. 页面结构参考 views/goods/product：index.tsx + hooks/ + components/ + styles.module.css。
3. UI：Ant Design 5、SAAS 蓝色主题、SAAS_CARD_STYLE。
4. 先用 mock，在 src/api/modules 预留接口路径与 types 字段。
5. TypeScript 禁止 any；中文界面文案。
【具体需求】
（粘贴你的页面需求）
```

---

## 六、联调自检清单（粘贴代码到 IDEA 后你做）

- [ ] `mvn compile` 通过  
- [ ] Swagger 能打开，新接口已注册  
- [ ] Postman 调通：带 Token、`code=200`、`data` 结构正确  
- [ ] 分页：`records` 有数据、`total` 正确  
- [ ] 字段名与前端 `api/types` 一致（驼峰）  
- [ ] 前端 Network 无 CORS、无 404 路径错误  

---

## 七、面试可说的「工作方式」一句话

> 我负责业务建模、表结构与 API 契约设计；在统一返回体与全局异常验证通过后，参考现有模块用 AI 生成后端样板代码并联调；前端在给定接口下用 AI 辅助实现管理台页面。

---

*文档根据当前仓库 `store-inventory-front` 整理，后端包名 `com.store.inventory` 请按你 IDEA 实际工程替换。*
