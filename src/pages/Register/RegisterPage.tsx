import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, MobileOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import {
  usernameRules,
  passwordRules,
  phoneRules,
  confirmPasswordRules,
} from '../../utils/formRules';
import brand from '../auth/authBrandShell.module.css';
import card from '../auth/authFormCard.module.css';
import ForkliftHeroIllustration from '../auth/ForkliftHeroIllustration';
import { AUTH_BRAND_SUBTITLE } from '../auth/authBrandSubtitle';

const { Text } = Typography;

type RegisterFormValues = {
  username: string;
  password: string;
  confirmPassword: string;
  phone: string;
};

/**
 * 注册页：用户名、密码、确认密码、手机号 + 跳转登录。
 * 业务逻辑、校验规则、提交处理与迁移前保持一致；壳层与登录页共用。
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
    <div className={brand.root}>
      <section className={brand.left} aria-label="品牌与场景展示">
        <div className={brand.leftInner}>
          <div className={brand.heroScene}>
            <ForkliftHeroIllustration />
          </div>
          <p className={brand.subtitle}>{AUTH_BRAND_SUBTITLE}</p>
        </div>
      </section>

      <section className={brand.right} aria-label="注册表单">
        <div className={card.card}>
          <div className={card.cardBody}>
            <h1 className={card.pageTitle}>创建账号</h1>
            <p className={card.pageDesc}>填写以下信息完成注册</p>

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
                  placeholder="至少 6 位密码"
                  autoComplete="new-password"
                  variant="outlined"
                />
              </Form.Item>
              <Form.Item
                name="confirmPassword"
                label="确认密码"
                dependencies={['password']}
                rules={confirmPasswordRules('password')}
                hasFeedback
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="请再次输入密码"
                  autoComplete="new-password"
                  variant="outlined"
                />
              </Form.Item>
              <Form.Item name="phone" label="手机号" rules={phoneRules} hasFeedback>
                <Input
                  prefix={<MobileOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="请输入 11 位手机号"
                  maxLength={11}
                  allowClear
                  variant="outlined"
                />
              </Form.Item>
              <Form.Item style={{ marginBottom: 12 }}>
                <Button type="primary" htmlType="submit" className={card.submit}>
                  注册
                </Button>
              </Form.Item>
              <div className={`${card.links} ${card.linksCenter}`}>
                <span>
                  <Text className={card.linkMuted}>已有账号？</Text>{' '}
                  <Link to="/login" className={card.linkAccent}>
                    返回登录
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
