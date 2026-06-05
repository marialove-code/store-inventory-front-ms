import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import DashboardPage from '@/views/dashboard';
import ModulePlaceholderPage from '@/views/dashboard/placeholder';
import LoginLogPage from '@/views/system/loginlog';
import OperLogPage from '@/views/system/operlog';
import UserManagementPage from '@/views/system/user';
import RoleManagementPage from '@/views/system/role';
import PermissionManagementPage from '@/views/system/permission';
import MenuManagementPage from '@/views/system/menu';
import OnlineUserPage from '@/views/system/online';
import ProductCategoryPage from '@/views/goods/category';
import ProductBrandPage from '@/views/goods/brand';
import ProductListPage from '@/views/goods/product';
import StockListPage from '@/views/stock/list';
import StockInPage from '@/views/stock/in';
import StockOutPage from '@/views/stock/out';
import StockWarnPage from '@/views/stock/warn';
import StockFlowPage from '@/views/stock/flow';
import OrderListPage from '@/views/order/list';
import OrderDeliveryPage from '@/views/order/delivery';
import OrderRefundPage from '@/views/order/refund';
import RedisMonitorPage from '@/views/monitor/redis';
import ServerMonitorPage from '@/views/monitor/server';
import ApiMonitorPage from '@/views/monitor/api';
import ShopProductPage from '@/views/shop/products';
import ShopSalesPage from '@/views/shop/sales';
import ShopDashboardPage from '@/views/shop/dashboard';
import ProfileInfoPage from '@/views/profile/info';
import ProfileLogsPage from '@/views/profile/logs';
import AiSqlPage from '@/views/ai/sql';
import AiOpsPage from '@/views/ai/ops';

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
  {
    path: 'system/loginlog',
    title: '登录日志',
    element: <LoginLogPage />,
    permissionCode: 'system:loginlog:list',
  },
  {
    path: 'system/operlog',
    title: '操作日志',
    element: <OperLogPage />,
    permissionCode: 'system:operlog:list',
  },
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
  {
    path: 'stock/list',
    title: '库存列表',
    element: <StockListPage />,
    permissionCode: 'inventory:stock:list',
  },
  {
    path: 'stock/in',
    title: '入库管理',
    element: <StockInPage />,
    permissionCode: 'inventory:stockin:list',
  },
  {
    path: 'stock/out',
    title: '出库管理',
    element: <StockOutPage />,
    permissionCode: 'inventory:stockout:list',
  },
  {
    path: 'stock/warn',
    title: '库存预警',
    element: <StockWarnPage />,
    permissionCode: 'inventory:warn:list',
  },
  {
    path: 'stock/flow',
    title: '库存流水',
    element: <StockFlowPage />,
    permissionCode: 'inventory:flow:list',
  },
  {
    path: 'order/list',
    title: '订单列表',
    element: <OrderListPage />,
    permissionCode: 'order:info:list',
  },
  {
    path: 'order/delivery',
    title: '发货管理',
    element: <OrderDeliveryPage />,
    permissionCode: 'order:delivery:list',
  },
  {
    path: 'order/refund',
    title: '退款管理',
    element: <OrderRefundPage />,
    permissionCode: 'order:refund:list',
  },
  {
    path: 'monitor/redis',
    title: 'Redis监控',
    element: <RedisMonitorPage />,
    permissionCode: 'monitor:redis:view',
  },
  {
    path: 'monitor/server',
    title: '服务监控',
    element: <ServerMonitorPage />,
    permissionCode: 'monitor:server:view',
  },
  {
    path: 'monitor/api',
    title: '接口监控',
    element: <ApiMonitorPage />,
    permissionCode: 'monitor:api:list',
  },
  {
    path: 'shop/products',
    title: '商品管理',
    element: <ShopProductPage />,
    permissionCode: 'shop:product:list',
  },
  {
    path: 'shop/sales',
    title: '销售开单',
    element: <ShopSalesPage />,
    permissionCode: 'shop:sale:list',
  },
  {
    path: 'shop/dashboard',
    title: '门店看板',
    element: <ShopDashboardPage />,
    permissionCode: 'shop:record:list',
  },
  {
    path: 'shop/records',
    title: '门店看板',
    element: <Navigate to="/shop/dashboard" replace />,
  },
  { path: 'profile', title: '个人中心', element: <ModulePlaceholderPage title="个人中心" /> },
  { path: 'profile/info', title: '我的信息', element: <ProfileInfoPage /> },
  { path: 'profile/logs', title: '我的日志', element: <ProfileLogsPage /> },
  { path: 'profile/pwd', title: '我的日志', element: <Navigate to="/profile/logs" replace /> },
  { path: 'ai/sql', title: 'AI SQL助手', element: <AiSqlPage /> },
  { path: 'ai/ops', title: 'AI运维助手', element: <AiOpsPage /> },
];
