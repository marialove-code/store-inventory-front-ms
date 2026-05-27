/** 判断是否拥有权限码（*:*:* 表示超管全开） */
export function hasPermission(permissions: string[], code: string): boolean {
  if (!permissions?.length) return false;
  if (permissions.includes('*:*:*')) return true;
  return permissions.includes(code);
}
