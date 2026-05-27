import { Button, Form, Input, Typography } from 'antd';
import { UserOutlined, LockOutlined, CheckOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import layout from '@/assets/styles/auth/authPageLayout.module.css';
import type { LoginPhase } from '../hooks/useLoginPage';
import styles from '../styles.module.css';

const { Text, Link: TypographyLink } = Typography;

type LoginFormProps = {
  form: ReturnType<typeof Form.useForm>[0];
  loginPhase: LoginPhase;
  isSubmitting: boolean;
  onFinish: (values: any) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
};

export function LoginForm({ form, loginPhase, isSubmitting, onFinish, onKeyDown }: LoginFormProps) {
  return (
    <section className={layout.formPanel} aria-label="登录">
      <div className={layout.formCard}>
        <h2 className={layout.pageTitle}>系统登录</h2>
        <Form
          form={form}
          className={layout.form}
          layout="vertical"
          size="large"
          onFinish={onFinish}
          onKeyDown={onKeyDown}
          disabled={isSubmitting}
        >
          <Form.Item
            name="userName"
            label="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="请输入用户名" />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" />
          </Form.Item>

          <Form.Item className={layout.submitRow}>
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loginPhase === 'loading'}
              disabled={loginPhase === 'success' || loginPhase === 'leaving'}
              icon={loginPhase === 'success' ? <CheckOutlined /> : undefined}
              className={`${layout.submit} ${loginPhase === 'success' ? styles.submitSuccess : ''}`}
            >
              {loginPhase === 'loading'
                ? '正在验证'
                : loginPhase === 'success'
                  ? '登录成功'
                  : '登录'}
            </Button>
          </Form.Item>

          <div className={layout.links}>
            <TypographyLink className={layout.linkMuted} href="#">
              忘记密码？
            </TypographyLink>
            <span className={layout.linkRight}>
              <Text className={layout.linkMuted}>还没有账号？</Text>{' '}
              <Link to="/register" className={layout.linkRegister}>
                立即注册
              </Link>
            </span>
          </div>
        </Form>
      </div>
    </section>
  );
}
