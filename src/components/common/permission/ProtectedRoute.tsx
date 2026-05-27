import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '@/store';
import NoPermissionPage from './NoPermissionPage';

type ProtectedRouteProps = {
  children: ReactNode;
  permissionCode?: string;
};

/** 路由守卫：登录校验 + 可选权限码校验 */
export default function ProtectedRoute({ children, permissionCode }: ProtectedRouteProps) {
  const token = sessionStorage.getItem('token');
  const { permissions } = useAuthStore();
  const permissionList = permissions ?? [];

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (permissionCode) {
    if (permissionList.includes('*:*:*')) {
      return children;
    }
    if (!permissionList.includes(permissionCode)) {
      return <NoPermissionPage />;
    }
  }

  return children;
}
