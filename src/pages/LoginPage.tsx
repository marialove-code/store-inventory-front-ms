import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { usernameRules, passwordRules } from '../utils/formRules';

type LoginFormValues = {
  username: string;
  password: string;
};

/**
 * 登录页：用户名 + 密码 + 跳转注册。
 */
export default function LoginPage() {
  const [form] = Form.useForm<LoginFormValues>();

  const onFinish = (values: LoginFormValues) => {
    // 演示项目：此处可替换为调用后端登录接口
    console.log('登录提交（演示）:', values);
    message.success('登录成功（演示，未对接后端）');
    // 实际项目中登录成功后通常：navigate('/dashboard')
  };

  return (
    <AuthLayout title="用户登录" subtitle="请输入您的账号信息">
      <Form form={form} layout="vertical" size="large" onFinish={onFinish} requiredMark="optional">
        <Form.Item name="username" label="用户名" rules={usernameRules} hasFeedback>
          <Input prefix={<UserOutlined />} placeholder="请输入用户名" autoComplete="username" allowClear />
        </Form.Item>
        <Form.Item name="password" label="密码" rules={passwordRules} hasFeedback>
          <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" autoComplete="current-password" />
        </Form.Item>
        <Form.Item style={{ marginBottom: 12 }}>
          <Button type="primary" htmlType="submit" block>
            登录
          </Button>
        </Form.Item>
        <div style={{ textAlign: 'center' }}>
          <Typography.Text type="secondary">还没有账号？</Typography.Text>{' '}
          <Link to="/register">立即注册</Link>
        </div>
      </Form>
    </AuthLayout>
  );
}
