import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import DashboardPage from '@/pages/Dashboard/DashboardPage';
import ModulePlaceholderPage from '@/pages/Dashboard/ModulePlaceholderPage';
import UserManagementPage from '@/pages/UserManagement/UserManagementPage';
import RoleManagementPage from '@/pages/RoleManagement/RoleManagementPage';
import PermissionManagementPage from '@/pages/PermissionManagement/PermissionManagementPage';
import MenuManagementPage from '@/pages/MenuManagement/MenuManagementPage';
import OnlineUserPage from '@/pages/OnlineUser/OnlineUserPage';
import ProductCategoryPage from '@/pages/ProductManagement/ProductCategoryPage';
import ProductBrandPage from '@/pages/ProductManagement/ProductBrandPage';
import ProductListPage from '@/pages/ProductManagement/ProductListPage';

export interface AdminRouteItem {
  path: string;
  title: string;
  element: ReactNode;
  permissionCode?: string;
}

/** 后台业务路由表（title 为路由元数据，浏览器标题见 appTitle.ts） */
export const adminRoutes: AdminRouteItem[] = [
  { path: 'index', title: '工作台', element: <DashboardPage /> },
  {
    path: 'system/user',
    title: '用户管理',
    element: <UserManagementPage />,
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
  { path: 'system/online', title: '在线用户', element: <OnlineUserPage /> },
  { path: 'system/loginlog', title: '登录日志', element: <ModulePlaceholderPage title="登录日志" /> },
  { path: 'system/operlog', title: '操作日志', element: <ModulePlaceholderPage title="操作日志" /> },
  {
    path: 'goods/product/list',
    title: '商品列表',
    element: <ProductListPage />,
    permissionCode: 'goods:product:list',
  },
  /** 兼容后台菜单仍为 goods/list 的旧配置 */
  {
    path: 'goods/list',
    title: '商品列表',
    element: <Navigate to="/goods/product/list" replace />,
  },
  {
    path: 'goods/category',
    title: '商品分类',
    element: <ProductCategoryPage />,
    permissionCode: 'goods:category:list',
  },
  {
    path: 'goods/brand',
    title: '商品品牌',
    element: <ProductBrandPage />,
    permissionCode: 'goods:brand:list',
  },
  { path: 'stock/list', title: '库存列表', element: <ModulePlaceholderPage title="库存列表" /> },
  { path: 'stock/in', title: '入库管理', element: <ModulePlaceholderPage title="入库管理" /> },
  { path: 'stock/out', title: '出库管理', element: <ModulePlaceholderPage title="出库管理" /> },
  { path: 'stock/warn', title: '库存预警', element: <ModulePlaceholderPage title="库存预警" /> },
  { path: 'stock/flow', title: '库存流水', element: <ModulePlaceholderPage title="库存流水" /> },
  { path: 'order/list', title: '订单列表', element: <ModulePlaceholderPage title="订单列表" /> },
  { path: 'order/deliver', title: '发货管理', element: <ModulePlaceholderPage title="发货管理" /> },
  { path: 'order/refund', title: '退款管理', element: <ModulePlaceholderPage title="退款管理" /> },
  { path: 'monitor/redis', title: 'Redis监控', element: <ModulePlaceholderPage title="Redis监控" /> },
  { path: 'monitor/server', title: '服务监控', element: <ModulePlaceholderPage title="服务监控" /> },
  { path: 'monitor/api', title: '接口监控', element: <ModulePlaceholderPage title="接口监控" /> },
  { path: 'profile', title: '个人中心', element: <ModulePlaceholderPage title="个人中心" /> },
  { path: 'profile/info', title: '我的信息', element: <ModulePlaceholderPage title="我的信息" /> },
  { path: 'profile/pwd', title: '修改密码', element: <ModulePlaceholderPage title="修改密码" /> },
];
