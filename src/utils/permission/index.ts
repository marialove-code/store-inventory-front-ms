/** 后端权限码与前端路由权限码的等价映射 */
const PERMISSION_EQUIVALENTS: Record<string, string[]> = {
  'shop:product:list': ['shop:products:list'],
  'shop:sale:list': ['shop:sales:list', 'shop:sales:add'],
};

/** 将后端权限码规范化为前端使用的权限集合（含等价码） */
export function normalizePermissions(permissions: string[]): string[] {
  const set = new Set(permissions ?? []);

  if (set.has('shop:manage')) {
    set.add('shop:view');
    set.add('shop:product:list');
    set.add('shop:sale:list');
  }

  Object.entries(PERMISSION_EQUIVALENTS).forEach(([frontendCode, backendCodes]) => {
    if (backendCodes.some((code) => set.has(code))) {
      set.add(frontendCode);
    }
  });

  return Array.from(set);
}

/** 判断是否拥有权限码（*:*:* 表示超管全开） */
export function hasPermission(permissions: string[], code: string): boolean {
  const normalized = normalizePermissions(permissions);
  if (!normalized.length) return false;
  if (normalized.includes('*:*:*')) return true;
  if (normalized.includes(code)) return true;

  const equivalents = PERMISSION_EQUIVALENTS[code];
  return equivalents?.some((alias) => normalized.includes(alias)) ?? false;
}

export { resolveDefaultHomePath } from './resolveDefaultHomePath';
