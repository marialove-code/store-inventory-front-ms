import { useEffect, useState, type KeyboardEvent } from 'react';
import { Form, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { authApi } from '@/api';
import useAuthStore from '@/store';
import { useDocumentTitle } from '@/hooks';
import { normalizePermissions } from '@/utils/permission';
import { resolveDefaultHomePath } from '@/utils/permission/resolveDefaultHomePath';

export type LoginPhase = 'idle' | 'loading' | 'success' | 'leaving';

const LOGIN_SUCCESS_DELAY_MS = 1000;
const PAGE_LEAVE_MS = 320;

export function useLoginPage() {
  const [form] = Form.useForm();
  const [loginPhase, setLoginPhase] = useState<LoginPhase>('idle');
  const navigate = useNavigate();

  useDocumentTitle();

  const isSubmitting = loginPhase !== 'idle';
  const { setPermissions, setCurrentUser } = useAuthStore.getState();

  useEffect(() => {
    localStorage.removeItem('loginUser');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('refreshToken');
    useAuthStore.getState().setPermissions([]);
    useAuthStore.getState().setCurrentUser(null);
  }, []);

  const handleLogin = async (values: any) => {
    if (loginPhase !== 'idle') return;

    setLoginPhase('loading');
    try {
      const res: any = await authApi.login(values);

      if (res.code === 200) {
        const user = res.data.user;
        const token = res.data.token;
        const refreshToken = res.data.refreshToken;

        localStorage.setItem('loginUser', JSON.stringify(user));
        sessionStorage.setItem('token', token);
        sessionStorage.setItem('refreshToken', refreshToken);

        const permissions = normalizePermissions(user.permissions || []);
        setPermissions(permissions);
        setCurrentUser({ ...user, permissions });

        setLoginPhase('success');
        await new Promise((resolve) => setTimeout(resolve, LOGIN_SUCCESS_DELAY_MS));
        setLoginPhase('leaving');
        await new Promise((resolve) => setTimeout(resolve, PAGE_LEAVE_MS));
        navigate(resolveDefaultHomePath(permissions), { replace: true });
      } else {
        setLoginPhase('idle');
        message.error(res.message || '登录失败');
      }
    } catch (err: any) {
      console.error('登录异常:', err);
      setLoginPhase('idle');
      const backendMsg = err?.response?.data?.message || err?.response?.data?.msg;
      message.error(backendMsg || '网络连接失败');
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      form.submit();
    }
  };

  return {
    form,
    loginPhase,
    isSubmitting,
    handleLogin,
    handleKeyDown,
  };
}
