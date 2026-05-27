import { useAuthStore } from './auth.store';

/** 权限状态由 auth store 统一管理，此处提供语义化访问 */
export const usePermissionStore = () => {
  const permissions = useAuthStore((s) => s.permissions);
  const setPermissions = useAuthStore((s) => s.setPermissions);
  const clearPermissions = useAuthStore((s) => s.clearPermissions);
  return { permissions, setPermissions, clearPermissions };
};
