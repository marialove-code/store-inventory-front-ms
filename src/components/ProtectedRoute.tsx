import { Navigate } from 'react-router-dom';

// 路由守卫：没登录就跳去登录页
const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  // 判断是否登录（看本地有没有用户信息）
  const isLogin = !!localStorage.getItem('loginUser');

  if (!isLogin) {
    // 未登录 → 跳登录
    return <Navigate to="/login" replace />;
  }

  // 已登录 → 正常显示页面
  return children;
};

export default ProtectedRoute;