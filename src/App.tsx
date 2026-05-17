import { Routes, Route, Navigate } from 'react-router-dom';

/**
 * ============================================
 * 登录 / 注册页面
 * ============================================
 */
import LoginPage from './pages/Login/LoginPage';
import RegisterPage from './pages/Register/RegisterPage';

/**
 * ============================================
 * 后台整体布局
 * （顶部 Header + 左侧菜单 + 内容区）
 * ============================================
 */
import AdminLayout from './layouts/AdminLayout';

/**
 * ============================================
 * 路由守卫
 * 未登录用户自动跳转登录页
 * ============================================
 */
import ProtectedRoute from './components/ProtectedRoute';

/**
 * ============================================
 * 首页
 * ============================================
 */
import DashboardPage from './pages/Dashboard/DashboardPage';

/**
 * ============================================
 * 占位页面（后续功能未开发时临时使用）
 * ============================================
 */
import ModulePlaceholderPage from './pages/Dashboard/ModulePlaceholderPage';

/**
 * ============================================
 * 用户管理页面
 * ============================================
 */
import UserManagementPage from './pages/UserManagement/UserManagementPage';

/**
 * ============================================
 * 路由配置类型
 * ============================================
 */
interface AppRouteItem {
  /**
   * 路由路径
   * 必须和数据库菜单 path 保持一致
   */
  path: string;

  /**
   * 页面标题
   * 后续：
   * - 面包屑
   * - tabs 标签页
   * - keepAlive
   * 都会使用
   */
  title: string;

  /**
   * 页面组件
   */
  element: JSX.Element;
}

/**
 * ============================================
 * 后台业务路由配置
 *
 * 企业级推荐写法：
 * 路由统一配置
 *
 * 好处：
 * 1. 后期动态权限方便
 * 2. 后期动态路由方便
 * 3. 后期面包屑方便
 * 4. 后期 tabs 页面方便
 * 5. 代码更清晰
 * ============================================
 */
const adminRoutes: AppRouteItem[] = [
  /**
   * ============================================
   * 首页
   * ============================================
   */
  {
    path: '/index',
    title: '工作台',
    element: <DashboardPage />,
  },

  /**
   * ============================================
   * 系统管理
   * ============================================
   */
  {
    path: '/system/user',
    title: '用户管理',
    element: <UserManagementPage />,
  },

  {
    path: '/system/role',
    title: '角色管理',
    element: (
      <ModulePlaceholderPage title="角色管理" />
    ),
  },

  {
    path: '/system/permission',
    title: '权限管理',
    element: (
      <ModulePlaceholderPage title="权限管理" />
    ),
  },

  {
    path: '/system/menu',
    title: '菜单管理',
    element: (
      <ModulePlaceholderPage title="菜单管理" />
    ),
  },

  {
    path: '/system/online',
    title: '在线用户',
    element: (
      <ModulePlaceholderPage title="在线用户" />
    ),
  },

  {
    path: '/system/loginlog',
    title: '登录日志',
    element: (
      <ModulePlaceholderPage title="登录日志" />
    ),
  },

  {
    path: '/system/operlog',
    title: '操作日志',
    element: (
      <ModulePlaceholderPage title="操作日志" />
    ),
  },

  /**
   * ============================================
   * 商品管理
   * ============================================
   */
  {
    path: '/goods/list',
    title: '商品列表',
    element: (
      <ModulePlaceholderPage title="商品列表" />
    ),
  },

  {
    path: '/goods/category',
    title: '商品分类',
    element: (
      <ModulePlaceholderPage title="商品分类" />
    ),
  },

  {
    path: '/goods/brand',
    title: '商品品牌',
    element: (
      <ModulePlaceholderPage title="商品品牌" />
    ),
  },

  /**
   * ============================================
   * 库存管理
   * ============================================
   */
  {
    path: '/stock/list',
    title: '库存列表',
    element: (
      <ModulePlaceholderPage title="库存列表" />
    ),
  },

  {
    path: '/stock/in',
    title: '入库管理',
    element: (
      <ModulePlaceholderPage title="入库管理" />
    ),
  },

  {
    path: '/stock/out',
    title: '出库管理',
    element: (
      <ModulePlaceholderPage title="出库管理" />
    ),
  },

  {
    path: '/stock/warn',
    title: '库存预警',
    element: (
      <ModulePlaceholderPage title="库存预警" />
    ),
  },

  {
    path: '/stock/flow',
    title: '库存流水',
    element: (
      <ModulePlaceholderPage title="库存流水" />
    ),
  },

  /**
   * ============================================
   * 订单管理
   * ============================================
   */
  {
    path: '/order/list',
    title: '订单列表',
    element: (
      <ModulePlaceholderPage title="订单列表" />
    ),
  },

  {
    path: '/order/deliver',
    title: '发货管理',
    element: (
      <ModulePlaceholderPage title="发货管理" />
    ),
  },

  {
    path: '/order/refund',
    title: '退款管理',
    element: (
      <ModulePlaceholderPage title="退款管理" />
    ),
  },

  /**
   * ============================================
   * 系统监控
   * ============================================
   */
  {
    path: '/monitor/redis',
    title: 'Redis监控',
    element: (
      <ModulePlaceholderPage title="Redis监控" />
    ),
  },

  {
    path: '/monitor/server',
    title: '服务监控',
    element: (
      <ModulePlaceholderPage title="服务监控" />
    ),
  },

  {
    path: '/monitor/api',
    title: '接口监控',
    element: (
      <ModulePlaceholderPage title="接口监控" />
    ),
  },

  /**
   * ============================================
   * 个人中心
   * ============================================
   */
  {
    path: '/profile',
    title: '个人中心',
    element: (
      <ModulePlaceholderPage title="个人中心" />
    ),
  },

  {
    path: '/profile/info',
    title: '我的信息',
    element: (
      <ModulePlaceholderPage title="我的信息" />
    ),
  },

  {
    path: '/profile/pwd',
    title: '修改密码',
    element: (
      <ModulePlaceholderPage title="修改密码" />
    ),
  },
];

/**
 * ============================================
 * App 根组件
 * ============================================
 */
function App() {
  return (
    <Routes>
      {/* ============================================
           登录页
      ============================================ */}
      <Route
        path="/login"
        element={<LoginPage />}
      />

      {/* ============================================
           注册页
      ============================================ */}
      <Route
        path="/register"
        element={<RegisterPage />}
      />

      {/* ============================================
           后台系统入口
      ============================================ */}
      <Route
        path="/"
        element={
          /**
           * 路由守卫
           * 未登录无法进入后台
           */
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* ============================================
             默认首页
             访问 / 自动跳转 /index
        ============================================ */}
        <Route
          index
          element={
            <Navigate
              to="/index"
              replace
            />
          }
        />

        {/* ============================================
             动态渲染后台业务路由
        ============================================ */}
        {adminRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={route.element}
          />
        ))}

        {/* ============================================
             后台404
             后台不存在页面 → 跳首页
        ============================================ */}
        <Route
          path="*"
          element={
            <Navigate
              to="/index"
              replace
            />
          }
        />
      </Route>

      {/* ============================================
           全局404
           非后台页面不存在 → 跳登录页
      ============================================ */}
      <Route
        path="*"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />
    </Routes>
  );
}

/**
 * ============================================
 * 导出 App
 * ============================================
 */
export default App;