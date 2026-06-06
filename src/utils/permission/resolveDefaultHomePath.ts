import { adminRoutes } from '@/router/adminRoutes';
import { hasPermission, normalizePermissions } from './index';

const SHOP_HOME_PRIORITY: Array<{ permission: string; path: string }> = [
  { permission: 'shop:view', path: '/shop/dashboard' },
  { permission: 'shop:sale:list', path: '/shop/records' },
  { permission: 'shop:product:list', path: '/shop/products' },
];

function hasAdminBusinessPermission(permissions: string[]): boolean {
  return permissions.some(
    (code) =>
      code.startsWith('system:') ||
      code.startsWith('goods:') ||
      code.startsWith('stock:') ||
      code.startsWith('order:') ||
      code.startsWith('monitor:') ||
      code.startsWith('dashboard:')
  );
}

/** 登录后默认落地页：销售员进门店看板，管理员进系统工作台 */
export function resolveDefaultHomePath(permissions: string[]): string {
  const normalized = normalizePermissions(permissions);

  if (hasPermission(normalized, '*:*:*')) {
    return '/index';
  }

  const hasShopPermission = normalized.some((code) => code.startsWith('shop:'));
  const preferShopHome = hasShopPermission && !hasAdminBusinessPermission(normalized);

  if (preferShopHome) {
    for (const item of SHOP_HOME_PRIORITY) {
      if (hasPermission(normalized, item.permission)) {
        return item.path;
      }
    }
  }

  for (const route of adminRoutes) {
    if (route.path === 'index') {
      if (!preferShopHome) return '/index';
      continue;
    }
    if (route.permissionCode && hasPermission(normalized, route.permissionCode)) {
      return `/${route.path}`;
    }
  }

  return '/profile/info';
}
