import { Navigate } from 'react-router-dom';
import useAuthStore from '@/store';
import { resolveDefaultHomePath } from '@/utils/permission/resolveDefaultHomePath';

/** 根据当前用户权限解析默认首页 */
export default function DefaultHomeRedirect() {
  const permissions = useAuthStore((s) => s.permissions) ?? [];
  return <Navigate to={resolveDefaultHomePath(permissions)} replace />;
}
