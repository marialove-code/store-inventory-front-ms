import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import DashboardPage from '@/views/dashboard';
import ModulePlaceholderPage from '@/views/dashboard/placeholder';
import UserManagementPage from '@/views/system/user';
import RoleManagementPage from '@/views/system/role';
import PermissionManagementPage from '@/views/system/permission';
import MenuManagementPage from '@/views/system/menu';
import OnlineUserPage from '@/views/system/online';
import ProductCategoryPage from '@/views/goods/category';
import ProductBrandPage from '@/views/goods/brand';
import ProductListPage from '@/views/goods/product';

export interface AdminRouteItem {
  path: string;
  title: string;
  element: ReactNode;
  permissionCode?: string;
}

/** 后台业务路由表 */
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
