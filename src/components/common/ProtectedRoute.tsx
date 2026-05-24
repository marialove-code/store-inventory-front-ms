import { Navigate } from 'react-router-dom';
import useAuthStore from '@/store/useAuthStore';

type ProtectedRouteProps = {
  children: JSX.Element;
  permissionCode?: string;
};

/** 路由守卫：登录校验 + 可选权限码校验 */
export default function ProtectedRoute({ children, permissionCode }: ProtectedRouteProps) {
  const token = sessionStorage.getItem('token');
  const { permissions } = useAuthStore();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (permissionCode) {
    if (permissions.includes('*:*:*')) {
      return children;
    }
    if (!permissions.includes(permissionCode)) {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
}
