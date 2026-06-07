import { Link } from 'react-router-dom';
import { Button, Form, Input, Typography } from 'antd';
import { UserOutlined, LockOutlined, MobileOutlined } from '@ant-design/icons';
import layout from '@/assets/styles/auth/authPageLayout.module.css';
import shell from '../../login/styles.module.css';
import type { RegisterFormValues } from '../hooks/useRegisterPage';
import styles from '../styles.module.css';

const { Text } = Typography;

type RegisterFormProps = {
  form: ReturnType<typeof Form.useForm<RegisterFormValues>>[0];
  onFinish: (values: RegisterFormValues) => void;
};

export function RegisterForm({ form, onFinish }: RegisterFormProps) {
  return (
    <section className={`${shell.formPanel} ${layout.formPanel}`} aria-label="注册">
      <div className={`${layout.formCard} ${styles.formCardRegister}`}>
        <h2 className={`${layout.pageTitle} ${styles.pageTitle}`}>创建账号</h2>
        <p className={styles.pageDesc}>填写以下信息完成注册</p>

        <Form
          form={form}
          className={layout.form}
          layout="vertical"
          size="large"
          onFinish={onFinish}
          requiredMark="optional"
        >
          <Form.Item
            name="username"
            label="用户名"
            rules={[
              { required: true, message: '请输入用户名' },
              { min: 3, max: 20, message: '长度3~20个字符' },
              { pattern: /^[a-zA-Z0-9_]+$/, message: '仅支持字母、数字、下划线' },
            ]}
            hasFeedback
          >
            <Input prefix={<UserOutlined />} placeholder="请输入用户名" autoComplete="username" allowClear />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
            rules={[
              { required: true, message: '请输入密码' },
              { min: 8, max: 20, message: '长度8~20位' },
              { pattern: /^(?=.*[A-Za-z])(?=.*\d)/, message: '必须包含字母+数字' },
            ]}
            hasFeedback
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="8-20位，含字母+数字"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="确认密码"
            dependencies={['password']}
            rules={[
              { required: true, message: '请确认密码' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次密码输入不一致'));
                },
              }),
            ]}
            hasFeedback
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请再次输入密码"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            name="phone"
            label="手机号"
            rules={[{ pattern: /^1[3-9]\d{9}$/, message: '请输入正确11位手机号' }]}
            hasFeedback
          >
            <Input
              prefix={<MobileOutlined />}
              placeholder="选填，请输入11位手机号"
              maxLength={11}
              allowClear
            />
          </Form.Item>

          <Form.Item className={layout.submitRow}>
            <Button type="primary" htmlType="submit" className={layout.submit} block>
              注册
            </Button>
          </Form.Item>

          <div className={`${layout.links} ${styles.linksCenter}`}>
            <span>
              <Text className={layout.linkMuted}>已有账号？</Text>{' '}
              <Link to="/login" className={layout.linkRegister}>
                返回登录
              </Link>
            </span>
          </div>
        </Form>
      </div>
    </section>
  );
}
