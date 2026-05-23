import React, { useEffect } from 'react';
import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import brand from '../auth/authBrandShell.module.css';
import card from '../auth/authFormCard.module.css';
import ForkliftHeroIllustration from '../auth/ForkliftHeroIllustration';
import { AUTH_BRAND_SUBTITLE } from '../auth/authBrandSubtitle';
import request from '../../utils/request';
import useAuthStore from '@/store/useAuthStore';

const { Text, Link: TypographyLink } = Typography;

export default function LoginPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  // 从 store 取出方法
  const { setPermissions, setCurrentUser } = useAuthStore.getState();

  // 登录页初始化：清理残留 token + 清空权限
  useEffect(() => {
    localStorage.removeItem('loginUser');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('refreshToken');
    useAuthStore.getState().setPermissions([]);
    useAuthStore.getState().setCurrentUser(null); // 清空用户信息
  }, []);

  // 登录提交
  const handleLogin = async (values: any) => {
    try {
      const res: any = await request.post('/auth/login', values);

      if (res.code === 200) {
        const user = res.data.user;
        const token = res.data.token;
        const refreshToken = res.data.refreshToken;

        localStorage.setItem('loginUser', JSON.stringify(user));
        sessionStorage.setItem('token', token);
        sessionStorage.setItem('refreshToken', refreshToken);

        console.log('====================================');
        console.log('👤 登录成功，用户信息：', user);
        console.log('🔐 用户权限：', user.permissions);

        const permissions = user.permissions || [];
        setPermissions(permissions);

        // ==========================================
        // 🔥 只加这一句：把用户信息存入 store
        // ==========================================
        setCurrentUser(user);
        console.log('【登录页日志】存入 store 的用户信息：', useAuthStore.getState().currentUser);

        console.log('✅ 已存入 ZUSTAND 权限：', useAuthStore.getState().permissions);
        console.log('✅ 已存入 ZUSTAND 用户：', useAuthStore.getState().currentUser);
        console.log('====================================');

        message.success('登录成功，正在进入系统', 1.5);
        navigate('/index', { replace: true });
      } else {
        message.error(res.message || '登录失败');
      }
    } catch (err: any) {
      console.error('登录异常:', err);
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