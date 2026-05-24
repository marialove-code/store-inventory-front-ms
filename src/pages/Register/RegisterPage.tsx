import { Link, useNavigate } from 'react-router-dom';
import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, MobileOutlined } from '@ant-design/icons';
import styles from './RegisterPage.module.css';
import topBarStyles from '../auth/authTopBar.module.css';
import request from '../../utils/request';
import LogoMainAnimated from '@/components/brand/LogoMainAnimated';
import BrandLogoIcon from '@/components/brand/BrandLogoIcon';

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
    <div className={styles.pageRoot}>
      <div className={styles.bgDecor} aria-hidden="true">
        <div className={`${styles.bgGlow} ${styles.bgGlow1}`} />
        <div className={`${styles.bgGlow} ${styles.bgGlow2}`} />
        <div className={styles.bgGrid} />
        <svg className={styles.bgCircuit} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path
            d="M80 160 H200 V280 M360 120 H480 V240 M1080 100 H1200 V220 M200 520 H320 V640 M880 480 H1000 V600"
            stroke="rgba(30, 94, 255, 0.056)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M200 280 L360 200 L520 320 M720 180 L880 260 L1040 140"
            stroke="rgba(30, 94, 255, 0.042)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
        <svg className={styles.bgLines} viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path
            d="M120 200 L320 280 L480 180 M900 120 L1100 200 L1280 320"
            stroke="rgba(30, 94, 255, 0.07)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      <header className={topBarStyles.topBar}>
        <BrandLogoIcon className={topBarStyles.topLogoImg} />
        <span className={topBarStyles.topBrandName}>智联数贸平台</span>
      </header>

      <div className={styles.mainLayout}>
        <section className={styles.brandPanel} aria-label="品牌展示">
          <div className={styles.brandMain}>
            <LogoMainAnimated className={styles.mainLogoImg} />
            <h1 className={styles.platformName}>智联数贸平台</h1>
            <p className={styles.slogan}>智慧互联 · 数贸赋能</p>
          </div>
        </section>

        <section className={styles.formPanel} aria-label="注册">
          <div className={`${styles.formCard} ${styles.formCardRegister}`}>
            <h2 className={styles.pageTitle}>创建账号</h2>
            <p className={styles.pageDesc}>填写以下信息完成注册</p>

            <Form
              form={form}
              className={styles.form}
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

              <Form.Item className={styles.submitRow}>
                <Button type="primary" htmlType="submit" className={styles.submit} block>
                  注册
                </Button>
              </Form.Item>

              <div className={`${styles.links} ${styles.linksCenter}`}>
                <span>
                  <Text className={styles.linkMuted}>已有账号？</Text>{' '}
                  <Link to="/login" className={styles.linkRegister}>
                    返回登录
                  </Link>
                </span>
              </div>
            </Form>
          </div>
        </section>
      </div>

      <footer className={styles.pageFooter}>
        <p className={styles.pageFooterText}>
          © 2024 智联数贸平台 版权所有 | 粤ICP备202400000000号-1 | 粤公网安备 440000020200000号
        </p>
      </footer>
    </div>
  );
}
