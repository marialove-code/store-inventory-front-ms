import { Link, useNavigate } from 'react-router-dom';
import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, MobileOutlined } from '@ant-design/icons';
import layout from '@/assets/styles/auth/authPageLayout.module.css';
import topBarStyles from '@/assets/styles/auth/authTopBar.module.css';
import brand from '@/assets/styles/auth/authBranding.module.css';
import { AuthPageBackground } from '@/components/business';
import { request } from '@/api';
import { BrandLogo } from '@/components/brand';
import { useDocumentTitle } from '@/hooks';
import styles from './RegisterPage.module.css';

const { Text } = Typography;

type RegisterFormValues = {
  username: string;
  password: string;
  confirmPassword: string;
  phone?: string;
};

export default function RegisterPage() {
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

      const res: any = await request.post('/auth/register', params);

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

  return (
    <div className={layout.pageRoot}>
      <AuthPageBackground />

      <header className={topBarStyles.topBar}>
        <BrandLogo variant="mark" className={topBarStyles.topLogoImg} />
        <span className={`${brand.brandFont} ${brand.header} ${styles.registerTitleFont}`}>
          智联数贸平台
        </span>
      </header>

      <div className={layout.mainLayout}>
        <section className={layout.brandPanel} aria-label="品牌展示">
          <div className={layout.brandMain}>
            <BrandLogo variant="main" className={layout.mainLogoImg} />
            <div className={layout.brandText}>
              <h1 className={`${brand.brandFont} ${brand.hero} ${styles.registerTitleFont}`}>
                智联数贸平台
              </h1>
              <p className={brand.slogan}>智慧互联 · 数贸赋能</p>
            </div>
          </div>
        </section>

        <section className={layout.formPanel} aria-label="注册">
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
      </div>

      <footer className={layout.pageFooter}>
        <p className={layout.pageFooterText}>
          © 2024 智联数贸平台 版权所有 | 粤ICP备202400000000号-1 | 粤公网安备 440000020200000号
        </p>
      </footer>
    </div>
  );
}
