import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, MobileOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import {
  usernameRules,
  passwordRules,
  phoneRules,
  confirmPasswordRules,
} from '../utils/formRules';

type RegisterFormValues = {
  username: string;
  password: string;
  confirmPassword: string;
  phone: string;
};

/**
 * 注册页：用户名、密码、确认密码、手机号 + 跳转登录。
 */
export default function RegisterPage() {
  const [form] = Form.useForm<RegisterFormValues>();

  const onFinish = (values: RegisterFormValues) => {
    // 演示项目：此处可替换为调用后端注册接口
    console.log('注册提交（演示）:', values);
    message.success('注册成功（演示，未对接后端）');
    // 如需注册后自动进入登录页，可在此调用：navigate('/login')
  };

  return (
    <AuthLayout title="创建账号" subtitle="填写以下信息完成注册">
      <Form form={form} layout="vertical" size="large" onFinish={onFinish} requiredMark="optional">
        <Form.Item name="username" label="用户名" rules={usernameRules} hasFeedback>
          <Input prefix={<UserOutlined />} placeholder="请输入用户名" autoComplete="username" allowClear />
        </Form.Item>
        <Form.Item name="password" label="密码" rules={passwordRules} hasFeedback>
          <Input.Password prefix={<LockOutlined />} placeholder="至少 6 位密码" autoComplete="new-password" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="确认密码"
          dependencies={['password']}
          rules={confirmPasswordRules('password')}
          hasFeedback
        >
          <Input.Password prefix={<LockOutlined />} placeholder="请再次输入密码" autoComplete="new-password" />
        </Form.Item>
        <Form.Item name="phone" label="手机号" rules={phoneRules} hasFeedback>
          <Input prefix={<MobileOutlined />} placeholder="请输入 11 位手机号" maxLength={11} allowClear />
        </Form.Item>
        <Form.Item style={{ marginBottom: 12 }}>
          <Button type="primary" htmlType="submit" block>
            注册
          </Button>
        </Form.Item>
        <div style={{ textAlign: 'center' }}>
          <Typography.Text type="secondary">已有账号？</Typography.Text>{' '}
          <Link to="/login">返回登录</Link>
        </div>
      </Form>
    </AuthLayout>
  );
}
