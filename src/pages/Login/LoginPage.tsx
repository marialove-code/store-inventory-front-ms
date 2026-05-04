import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { DEMO_DISPLAY_NAME_KEY } from '../../constants/demoAuth';
import { usernameRules, passwordRules } from '../../utils/formRules';
import brand from '../auth/authBrandShell.module.css';
import card from '../auth/authFormCard.module.css';
import ForkliftHeroIllustration from '../auth/ForkliftHeroIllustration';
import { AUTH_BRAND_SUBTITLE } from '../auth/authBrandSubtitle';

const { Text, Link: TypographyLink } = Typography;

type LoginFormValues = {
  username: string;
  password: string;
};

/**
 * 登录页：用户名 + 密码 + 忘记密码 / 注册入口。
 * 业务逻辑、校验规则、提交处理保持不变。
 */
export default function LoginPage() {
  const [form] = Form.useForm<LoginFormValues>();
  const navigate = useNavigate();

  const onFinish = (values: LoginFormValues) => {
    // 演示项目：此处可替换为调用后端登录接口
    console.log('登录提交（演示）:', values);
    sessionStorage.setItem(DEMO_DISPLAY_NAME_KEY, values.username);
    message.success('登录成功（演示，未对接后端）');
    void navigate('/dashboard', { replace: true });
  };

  return (
    <div className={brand.root}>
      <section className={brand.left} aria-label="品牌与场景展示">
        <div className={brand.leftInner}>
          <div className={brand.heroScene}>
            <ForkliftHeroIllustration />
          </div>
          <p className={brand.subtitle}>{AUTH_BRAND_SUBTITLE}</p>
        </div>
      </section>

      <section className={brand.right} aria-label="登录表单">
        <div className={card.card}>
          <div className={card.cardBody}>
            <h1 className={card.pageTitle}>系统登录</h1>
            <p className={card.pageDesc}>请输入您的账号信息</p>

            <Form form={form} layout="vertical" size="large" onFinish={onFinish} requiredMark="optional">
              <Form.Item name="username" label="用户名" rules={usernameRules} hasFeedback>
                <Input
                  prefix={<UserOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="请输入用户名"
                  autoComplete="username"
                  allowClear
                  variant="outlined"
                />
              </Form.Item>
              <Form.Item name="password" label="密码" rules={passwordRules} hasFeedback>
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="请输入密码"
                  autoComplete="current-password"
                  variant="outlined"
                />
              </Form.Item>
              <Form.Item style={{ marginBottom: 14 }}>
                <Button type="primary" htmlType="submit" className={card.submit}>
                  登录
                </Button>
              </Form.Item>
              <div className={card.links}>
                <TypographyLink
                  className={card.linkAccent}
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                  href="#"
                >
                  忘记密码？
                </TypographyLink>
                <span>
                  <Text className={card.linkMuted}>还没有账号？</Text>{' '}
                  <Link to="/register" className={card.linkAccent}>
                    立即注册
                  </Link>
                </span>
              </div>
            </Form>
          </div>
        </div>
      </section>
    </div>
  );
}
