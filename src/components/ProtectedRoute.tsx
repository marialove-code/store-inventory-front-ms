import { Navigate } from 'react-router-dom';
import useAuthStore from '@/store/useAuthStore'; // 新增

/**
 * 路由守卫组件
 * 1. 检查是否登录
 * 2. 检查是否拥有页面权限
 */
const ProtectedRoute = ({ 
  children, 
  permissionCode  // 新增：接收权限码
}: { 
  children: JSX.Element,
  permissionCode?: string  // 可选，不传就只校验登录
}) => {
  const token = sessionStorage.getItem('token');
  const { permissions } = useAuthStore(); // 从 zustand 获取权限

  const isLogin = !!token;

  // 1. 未登录 → 跳登录
  if (!isLogin) {
    console.warn('检测到未登录，拦截并跳转至登录页');
    return <Navigate to="/login" replace />;
  }

  // 2. 已登录，但传入了权限码 → 校验权限
  if (permissionCode) {
    // 超级管理员直接放行
    if (permissions.includes('*:*:*')) {
      return children;
    }
    // 没有权限 → 跳403或登录页
    if (!permissions.includes(permissionCode)) {
      console.warn('无页面权限：', permissionCode);
      return <Navigate to="/login" replace />;
    }
  }

  // 3. 正常放行
  console.log('已登录，渲染子组件');
  return children;
};

export default ProtectedRoute;