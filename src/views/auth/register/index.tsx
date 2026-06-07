import { RegisterForm } from './components/RegisterForm';
import { useRegisterPage } from './hooks/useRegisterPage';

export default function RegisterPage() {
  const { form, onFinish } = useRegisterPage();

  return <RegisterForm form={form} onFinish={onFinish} />;
}
