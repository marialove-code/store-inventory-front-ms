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
      const res: any = await request.post('/sysUser/login', {
        userName: values.userName,
        password: values.password
      });

      if (res.code === 0) {
        localStorage.setItem("loginUser", JSON.stringify(res.data));
        message.success('登录成功，正在进入系统');
        // 2秒后跳转到 dashboard
        setTimeout(() => {
          navigate('/dashboard', { replace: true });
        }, 2000);
      } else {
        message.error(res.message || '登录失败');
      }

    } catch (err: any) {
      message.error(err?.response?.data?.message || '登录失败，请稍后重试');
      console.error(err);
    }
  };

  // ✅ 回车触发登录
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      form.submit(); // 回车直接提交表单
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

            {/* 👇 在这里加了 onKeyDown */}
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