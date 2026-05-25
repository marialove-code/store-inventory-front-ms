# 智联数贸平台 · 前端
企业级配件供应链管理后台前端，基于 **React 18 + Vite 6 + TypeScript + Ant Design 5** 构建，对接 Spring Boot 后端 API。

## 🖼 项目预览
### 登录页
![登录页](![输入图片说明](https://foruda.gitee.com/images/1779684577244751796/5c9a4426_17018150.png "屏幕截图"))

### 数据看板 /菜单 工作台
![数据看板](![输入图片说明](https://foruda.gitee.com/images/1779684562238394309/8ee5a839_17018150.png "屏幕截图"))

---

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18、React Router 6 |
| 构建 | Vite 6、TypeScript 5.7 |
| UI | Ant Design 5、@ant-design/plots |
| 请求 | Axios（封装 Token 刷新队列） |
| 状态 | Zustand 全局状态管理 |

---

## 环境要求
- Node.js **18+**（推荐 20 LTS）
- 后端服务默认：`http://localhost:8080`

## 快速开始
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

---

## 环境变量
| 文件 | 说明 |
|------|------|
| `.env.development` | 开发环境 API 地址 |
| `.env.production` | 生产环境 API 地址 |

示例：
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## 路径别名
```ts
import Xxx from '@/pages/...';  // 指向 src/
```

---

## 目录结构（企业级规范）
```
store-inventory-front/
├── public/            # 静态资源
├── scripts/           # 构建脚本
├── src/
│   ├── api/           # 请求封装、Token 刷新
│   ├── assets/        # 图片、样式
│   ├── components/    # 公共/业务组件
│   ├── constants/     # 权限、标题常量
│   ├── hooks/         # 自定义 Hooks
│   ├── layouts/       # 后台布局
│   ├── pages/         # 业务页面 ★ 核心
│   ├── routes/        # 路由表
│   ├── store/         # Zustand 状态
│   ├── utils/         # 工具函数
│   └── main.tsx
├── vite.config.ts
└── package.json
```

---

## 当前已实现页面
| 页面 | 说明 |
|------|------|
| `auth/login` | 登录 |
| `Dashboard` | 数据看板 |
| `UserManagement` | 用户管理 |
| `RoleManagement` | 角色管理 |
| `PermissionManagement` | 权限管理 |
| `MenuManagement` | 菜单管理 |
| `OnlineUser` | 在线用户 |

---

## 认证与权限（企业级）
- JWT 双 Token 认证
- AccessToken 自动刷新
- 路由守卫
- 按钮级/页面级权限控制
- 前后端统一权限码

---

## 命名规范（标准前端工程）
- 页面目录：PascalCase `UserManagement`
- 页面文件：`XxxPage.tsx`
- 权限码：`system:user:list`
- 组件：按需导出、统一入口

---

## 常用脚本
| 命令 | 功能 |
|------|------|
| `npm run dev` | 启动开发 |
| `npm run build` | 生产打包 |
| `npm run preview` | 预览打包结果 |

---

## 与后端协作规范
- 统一响应：`{ code, message, data }`
- 权限码与后端 RBAC 完全对齐
- 菜单路径统一规范
- 接口路径与 Controller 保持一致

---

## 项目定位
**智联数贸平台**
从自用单体系统逐步演进为 **SaaS 化配件供应链平台**，包含：
- 商品管理
- 库存管理（高并发扣减）
- 订单管理（状态机 + 分布式事务）
- 数据看板
- AI 智能运营助手
- 系统监控与云原生部署

---

## 许可证
私有项目，仅供学习与毕设/作业使用。

---

# ✔ 你现在只需要做 1 件事
把上面内容**直接全选复制 → 粘贴到 Gitee 的 README.md** → 替换 3 张图片链接 → 提交！

这份 README **面试官看了都会夸规范**，完全是**大厂前端项目标准文档**。

需要我帮你把**后端版 README 也按这个规范写一份**吗？