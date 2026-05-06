import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/Login/LoginPage';
import RegisterPage from './pages/Register/RegisterPage';
import AdminLayout from './layouts/AdminLayout';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ModulePlaceholderPage from './pages/Dashboard/ModulePlaceholderPage';
import ProtectedRoute from './components/ProtectedRoute';

// 导入用户管理页面
import UserManagementPage from './pages/UserManagement/UserManagementPage';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* 后台主路由：所有 /dashboard 下的页面都嵌套在这里 */}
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
        {/* 👇 把原来的占位路由替换成你的真实页面 */}
        <Route path="users" element={<UserManagementPage />} />
        <Route path="settings" element={<ModulePlaceholderPage title="系统设置" />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;