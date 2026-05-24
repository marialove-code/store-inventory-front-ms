import React, { useEffect, useState } from 'react';
import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, CheckOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import layout from '../auth/authPageLayout.module.css';
import styles from './LoginPage.module.css';
import topBarStyles from '../auth/authTopBar.module.css';
import brand from '../auth/authBranding.module.css';
import AuthPageBackground from '../auth/AuthPageBackground';
import request from '../../utils/request';
import useAuthStore from '@/store/useAuthStore';
import BrandLogo from '@/components/brand/BrandLogo';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const { Text, Link: TypographyLink } = Typography;

type LoginPhase = 'idle' | 'loading' | 'success' | 'leaving';

const LOGIN_SUCCESS_DELAY_MS = 1000;
const PAGE_LEAVE_MS = 320;

export default function LoginPage() {
  const [form] = Form.useForm();
  const [loginPhase, setLoginPhase] = useState<LoginPhase>('idle');
  const navigate = useNavigate();

  useDocumentTitle();

  const isSubmitting = loginPhase !== 'idle';

  const { setPermissions, setCurrentUser } = useAuthStore.getState();

  useEffect(() => {
    localStorage.removeItem('loginUser');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('refreshToken');
    useAuthStore.getState().setPermissions([]);
    useAuthStore.getState().setCurrentUser(null);
  }, []);

  const handleLogin = async (values: any) => {
    if (loginPhase !== 'idle') return;

    setLoginPhase('loading');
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
        setCurrentUser(user);
        console.log('【登录页日志】存入 store 的用户信息：', useAuthStore.getState().currentUser);
        console.log('✅ 已存入 ZUSTAND 权限：', useAuthStore.getState().permissions);
        console.log('✅ 已存入 ZUSTAND 用户：', useAuthStore.getState().currentUser);
        console.log('====================================');

        setLoginPhase('success');
        await new Promise((resolve) => setTimeout(resolve, LOGIN_SUCCESS_DELAY_MS));
        setLoginPhase('leaving');
        await new Promise((resolve) => setTimeout(resolve, PAGE_LEAVE_MS));
        navigate('/index', { replace: true });
      } else {
        setLoginPhase('idle');
        message.error(res.message || '登录失败');
      }
    } catch (err: any) {
      console.error('登录异常:', err);
      setLoginPhase('idle');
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
    <div
      className={`${layout.pageRoot} ${loginPhase === 'leaving' ? styles.pageLeaving : ''}`}
    >
      <AuthPageBackground />

      <header className={topBarStyles.topBar}>
        <BrandLogo variant="mark" className={topBarStyles.topLogoImg} />
        <span className={`${brand.brandFont} ${brand.header}`}>智联数贸平台</span>
      </header>

      <div className={layout.mainLayout}>
        <section className={layout.brandPanel} aria-label="品牌展示">
          <div className={layout.brandMain}>
            <BrandLogo variant="main" className={layout.mainLogoImg} />
            <div className={layout.brandText}>
              <h1 className={`${brand.brandFont} ${brand.hero}`}>智联数贸平台</h1>
              <p className={brand.slogan}>智慧互联 · 数贸赋能</p>
            </div>
          </div>
        </section>

        <section className={layout.formPanel} aria-label="登录">
          <div className={layout.formCard}>
            <h2 className={layout.pageTitle}>系统登录</h2>
            <Form
              form={form}
              className={layout.form}
              layout="vertical"
              size="large"
              onFinish={handleLogin}
              onKeyDown={handleKeyDown}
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
      </div>

      <footer className={layout.pageFooter}>
        <p className={layout.pageFooterText}>
          © 2024 智联数贸平台 版权所有 | 粤ICP备202400000000号-1 | 粤公网安备 440000020200000号
        </p>
      </footer>
    </div>
  );
}
