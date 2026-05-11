import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import brand from '../auth/authBrandShell.module.css';
import card from '../auth/authFormCard.module.css';
import ForkliftHeroIllustration from '../auth/ForkliftHeroIllustration';
import { AUTH_BRAND_SUBTITLE } from '../auth/authBrandSubtitle';
import request from '../../utils/request';

const { Text, Link: TypographyLink } = Typography;

export default function LoginPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  // 登录提交
  const handleLogin = async (values: any) => {
    try {
      const res: any = await request.post('/auth/login', values);

      // 后端统一成功码 200
      if (res.code === 200) {
        const user = res.data.user;
        const token = res.data.token;
        const refreshToken = res.data.refreshToken;

        localStorage.setItem('loginUser', JSON.stringify(user));
        sessionStorage.setItem('token', token);
        sessionStorage.setItem('refreshToken', refreshToken);

        message.success('登录成功，正在进入系统', 1.5);
        navigate('/dashboard', { replace: true });

      } else {
        // 这里直接显示后端返回的 message，比如“用户名或密码错误”
        message.error(res.message || '登录失败');
      }
    } catch (err: any) {
      console.error('登录异常:', err);
      // 接口请求失败时，优先拿后端返回的错误信息
      const backendMsg = err?.response?.data?.message || err?.response?.data?.msg;
      message.error(backendMsg || '网络连接失败');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      form.submit();
    }
  };

  return (
    <div className={brand.root}>
      <section className={brand.left}>
        <div className={brand.leftInner}>
          <div className={brand.heroScene}>
            <ForkliftHeroIllustration />
          </div>
          <p className={brand.subtitle}>{AUTH_BRAND_SUBTITLE}</p>
        </div>
      </section>

      <section className={brand.right}>
        <div className={card.card}>
          <div className={card.cardBody}>
            <h1 className={card.pageTitle}>系统登录</h1>
            <Form
              form={form}
              layout="vertical"
              size="large"
              onFinish={handleLogin}
              onKeyDown={handleKeyDown}
            >
              <Form.Item
                name="userName"
                label="用户名"
                rules={[{ required: true, message: '请输入用户名' }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="请输入用户名"
                />
              </Form.Item>

              <Form.Item
                name="password"
                label="密码"
                rules={[{ required: true, message: '请输入密码' }]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#b4bcc8' }} />}
                  placeholder="请输入密码"
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: 14 }}>
                <Button type="primary" htmlType="submit" className={card.submit} block>
                  登录
                </Button>
              </Form.Item>

              <div className={card.links}>
                <TypographyLink className={card.linkAccent} href="#">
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