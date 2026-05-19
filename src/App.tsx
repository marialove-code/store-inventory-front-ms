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
 * ============================================
 */
import AdminLayout from './layouts/AdminLayout';

/**
 * ============================================
 * 路由守卫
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
 * 占位页面
 * ============================================
 */
import ModulePlaceholderPage from './pages/Dashboard/ModulePlaceholderPage';

/**
 * ============================================
 * 用户管理
 * ============================================
 */
import UserManagementPage from './pages/UserManagement/UserManagementPage';


/**
 * ============================================
 * 角色管理
 * ============================================
 */
import RoleManagementPage from './pages/RoleManagement/RoleManagementPage';


/**
 * ============================================
 * 权限管理
 * ============================================
 */
import PermissionManagementPage from './pages/PermissionManagement/PermissionManagementPage';



/**
 * ============================================
 * 菜单管理
 * ============================================
 */

import MenuManagementPage from './pages/MenuManagement/MenuManagementPage';





/**
 * ============================================
 * 路由配置类型
 * ============================================
 */
interface AppRouteItem {
  path: string;
  title: string;
  element: JSX.Element;
}

/**
 * ============================================
 * 后台业务路由
 *
 * ⚠️ React Router v6 嵌套路由：
 * 子路由不能以 / 开头
 * ============================================
 */
const adminRoutes: AppRouteItem[] = [
  /**
   * 首页
   */
  {
    path: 'index',
    title: '工作台',
    element: <DashboardPage />,
  },

  /**
   * 系统管理
   */
  {
    path: 'system/user',
    title: '用户管理',
    element: <UserManagementPage />,
  },

  {
    path: 'system/role',
    title: '角色管理',
    element: <RoleManagementPage />,
  },

  {
    path: 'system/permission',
    title: '权限管理',
    element: <PermissionManagementPage />,
  },

  {
    path: 'system/menu',
    title: '菜单管理',
    element: <MenuManagementPage />,
  },

  {
    path: 'system/online',
    title: '在线用户',
    element: <ModulePlaceholderPage title="在线用户" />,
  },

  {
    path: 'system/loginlog',
    title: '登录日志',
    element: <ModulePlaceholderPage title="登录日志" />,
  },

  {
    path: 'system/operlog',
    title: '操作日志',
    element: <ModulePlaceholderPage title="操作日志" />,
  },

  /**
   * 商品管理
   */
  {
    path: 'goods/list',
    title: '商品列表',
    element: <ModulePlaceholderPage title="商品列表" />,
  },

  {
    path: 'goods/category',
    title: '商品分类',
    element: <ModulePlaceholderPage title="商品分类" />,
  },

  {
    path: 'goods/brand',
    title: '商品品牌',
    element: <ModulePlaceholderPage title="商品品牌" />,
  },

  /**
   * 库存管理
   */
  {
    path: 'stock/list',
    title: '库存列表',
    element: <ModulePlaceholderPage title="库存列表" />,
  },

  {
    path: 'stock/in',
    title: '入库管理',
    element: <ModulePlaceholderPage title="入库管理" />,
  },

  {
    path: 'stock/out',
    title: '出库管理',
    element: <ModulePlaceholderPage title="出库管理" />,
  },

  {
    path: 'stock/warn',
    title: '库存预警',
    element: <ModulePlaceholderPage title="库存预警" />,
  },

  {
    path: 'stock/flow',
    title: '库存流水',
    element: <ModulePlaceholderPage title="库存流水" />,
  },

  /**
   * 订单管理
   */
  {
    path: 'order/list',
    title: '订单列表',
    element: <ModulePlaceholderPage title="订单列表" />,
  },

  {
    path: 'order/deliver',
    title: '发货管理',
    element: <ModulePlaceholderPage title="发货管理" />,
  },

  {
    path: 'order/refund',
    title: '退款管理',
    element: <ModulePlaceholderPage title="退款管理" />,
  },

  /**
   * 系统监控
   */
  {
    path: 'monitor/redis',
    title: 'Redis监控',
    element: <ModulePlaceholderPage title="Redis监控" />,
  },

  {
    path: 'monitor/server',
    title: '服务监控',
    element: <ModulePlaceholderPage title="服务监控" />,
  },

  {
    path: 'monitor/api',
    title: '接口监控',
    element: <ModulePlaceholderPage title="接口监控" />,
  },

  /**
   * 个人中心
   */
  {
    path: 'profile',
    title: '个人中心',
    element: <ModulePlaceholderPage title="个人中心" />,
  },

  {
    path: 'profile/info',
    title: '我的信息',
    element: <ModulePlaceholderPage title="我的信息" />,
  },

  {
    path: 'profile/pwd',
    title: '修改密码',
    element: <ModulePlaceholderPage title="修改密码" />,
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
      {/* 登录 */}
      <Route
        path="/login"
        element={<LoginPage />}
      />

      {/* 注册 */}
      <Route
        path="/register"
        element={<RegisterPage />}
      />

      {/* 后台 */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* 默认首页 */}
        <Route
          index
          element={
            <Navigate
              to="/index"
              replace
            />
          }
        />

        {/* 动态业务路由 */}
        {adminRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={route.element}
          />
        ))}

        {/* 后台404 */}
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

      {/* 全局404 */}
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

export default App;