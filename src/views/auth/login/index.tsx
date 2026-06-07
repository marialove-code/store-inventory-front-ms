import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { AuthShellContext } from '../AuthShell';
import { LoginForm } from './components/LoginForm';
import { useLoginPage } from './hooks/useLoginPage';

export default function LoginPage() {
  const { setShellLeaving } = useOutletContext<AuthShellContext>();
  const { form, loginPhase, isSubmitting, handleLogin, handleKeyDown } = useLoginPage();

  useEffect(() => {
    setShellLeaving(loginPhase === 'leaving');
  }, [loginPhase, setShellLeaving]);

  return (
    <LoginForm
      form={form}
      loginPhase={loginPhase}
      isSubmitting={isSubmitting}
      onFinish={handleLogin}
      onKeyDown={handleKeyDown}
    />
  );
}
