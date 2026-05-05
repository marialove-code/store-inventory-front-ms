import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/Login/LoginPage';
import RegisterPage from './pages/Register/RegisterPage';
import AdminLayout from './layouts/AdminLayout';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ModulePlaceholderPage from './pages/Dashboard/ModulePlaceholderPage';
import ProtectedRoute from './components/ProtectedRoute'; // 👈 我加的

/**
 * 根路由：登录 / 注册 / 后台（数据看板及模块占位）
 */
function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* 👇 只改了这里：套上路由守卫 */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="inventory" element={<ModulePlaceholderPage title="库存管理" />} />
        <Route path="parts" element={<ModulePlaceholderPage title="配件管理" />} />
        <Route path="inbound" element={<ModulePlaceholderPage title="入库管理" />} />
        <Route path="outbound" element={<ModulePlaceholderPage title="出库管理" />} />
        <Route path="orders" element={<ModulePlaceholderPage title="订单管理" />} />
        <Route path="customers" element={<ModulePlaceholderPage title="客户管理" />} />
        <Route path="suppliers" element={<ModulePlaceholderPage title="供应商管理" />} />
        <Route path="users" element={<ModulePlaceholderPage title="用户管理" />} />
        <Route path="settings" element={<ModulePlaceholderPage title="系统设置" />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;