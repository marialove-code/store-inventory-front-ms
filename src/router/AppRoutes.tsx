import { Routes, Route, Navigate } from 'react-router-dom';
import { SHOW_REGISTER } from '@/constants';
import AuthShell from '@/views/auth/AuthShell';
import LoginPage from '@/views/auth/login';
import RegisterPage from '@/views/auth/register';
import { AdminLayout } from '@/layouts';
import { DefaultHomeRedirect, ProtectedRoute } from '@/components/common';
import { adminRoutes } from './adminRoutes';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthShell />}>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/register"
          element={SHOW_REGISTER ? <RegisterPage /> : <Navigate to="/login" replace />}
        />
      </Route>

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DefaultHomeRedirect />} />

        {adminRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={
              <ProtectedRoute permissionCode={route.permissionCode}>
                {route.element}
              </ProtectedRoute>
            }
          />
        ))}

        <Route path="*" element={<DefaultHomeRedirect />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
