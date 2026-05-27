import { Form, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { authApi } from '@/api';
import { useDocumentTitle } from '@/hooks';

export type RegisterFormValues = {
  username: string;
  password: string;
  confirmPassword: string;
  phone?: string;
};

export function useRegisterPage() {
  const [form] = Form.useForm<RegisterFormValues>();
  const navigate = useNavigate();

  useDocumentTitle();

  const onFinish = async (values: RegisterFormValues) => {
    try {
      const params = {
        userName: values.username,
        password: values.password,
        phone: values.phone || '',
      };

      const res: any = await authApi.register(params);

      if (res.code === 200) {
        message.success('注册成功，即将跳转登录页');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else if (res.code === 1001) {
        message.error(res.message || '用户名已存在');
      } else {
        message.error(res.message || '注册失败');
      }
    } catch (err: any) {
      message.error(err?.response?.data?.message || '注册失败，请稍后重试');
      console.error('注册接口异常：', err);
    }
  };

  return { form, onFinish };
}
