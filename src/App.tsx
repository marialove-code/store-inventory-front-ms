import { Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './pages/Login/LoginPage';
import RegisterPage from './pages/Register/RegisterPage';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ModulePlaceholderPage from './pages/Dashboard/ModulePlaceholderPage';
import UserManagementPage from './pages/UserManagement/UserManagementPage';
import RoleManagementPage from './pages/RoleManagement/RoleManagementPage';
import PermissionManagementPage from './pages/PermissionManagement/PermissionManagementPage';
import MenuManagementPage from './pages/MenuManagement/MenuManagementPage';
import OnlineUserPage from './pages/OnlineUser/OnlineUserPage';



interface AppRouteItem {
  path: string;
  title: string;
  element: JSX.Element;
  permissionCode?: string;
}

function App() {
  const adminRoutes: AppRouteItem[] = [
    {
      path: 'index',
      title: '工作台',
      element: <DashboardPage />,
    },
    {
      path: 'system/user',
      title: '用户管理',
      element: <UserManagementPage />,
      // 👇 直接写死权限字符串，根本不用 PERMISSIONS 对象
      permissionCode: 'system:user:list',
    },
    {
      path: 'system/role',
      title: '角色管理',
      element: <RoleManagementPage />,
      permissionCode: 'system:role:list',
    },
    {
      path: 'system/permission',
      title: '权限管理',
      element: <PermissionManagementPage />,
      permissionCode: 'system:permission:list',
    },
    {
      path: 'system/menu',
      title: '菜单管理',
      element: <MenuManagementPage />,
      permissionCode: 'system:menu:list',
    },
    {
      path: 'system/online',
      title: '在线用户',
      element: <OnlineUserPage />,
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

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/index" replace />} />

        {adminRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={
              <ProtectedRoute permissionCode={route.permissionCode}>
                {route.element}
              </ProtectedRoute>
            }
          />
        ))}

        <Route path="*" element={<Navigate to="/index" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;