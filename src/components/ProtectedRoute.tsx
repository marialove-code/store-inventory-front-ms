import { Navigate } from 'react-router-dom';

/**
 * 路由守卫组件
 * 检查本地存储中是否存在用户信息标识
 */
const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = sessionStorage.getItem('token');
  console.log('ProtectedRoute 检查 token:', token);  // 🔥 加这行
  
  const isLogin = !!token;

  if (!isLogin) {
    console.warn('检测到未登录，拦截并跳转至登录页');
    return <Navigate to="/login" replace />;
  }

  console.log('已登录，渲染子组件');  // 🔥 加这行
  return children;
};

export default ProtectedRoute;