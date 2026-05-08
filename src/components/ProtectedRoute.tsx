import { Navigate } from 'react-router-dom';

/**
 * 路由守卫组件
 * 检查本地存储中是否存在用户信息标识
 */
const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  // 🟢 这里的 Key 必须和 LoginPage 存入的一模一样
  const isLogin = !!localStorage.getItem('loginUser');

  if (!isLogin) {
    // 如果没有 loginUser，重定向到登录页
    console.warn('检测到未登录，拦截并跳转至登录页');
    return <Navigate to="/login" replace />;
  }

  // 已登录，正常渲染子组件（如 AdminLayout）
  return children;
};

export default ProtectedRoute;