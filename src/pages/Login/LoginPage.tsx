import React, { useEffect } from 'react';
import { Button, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import styles from './LoginPage.module.css';
import request from '../../utils/request';
import useAuthStore from '@/store/useAuthStore';
import LogoMainAnimated from '@/components/brand/LogoMainAnimated';
import LogoMarkAnimated from '@/components/brand/LogoMarkAnimated';

const { Text, Link: TypographyLink } = Typography;

export default function LoginPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const { setPermissions, setCurrentUser } = useAuthStore.getState();

  useEffect(() => {
    localStorage.removeItem('loginUser');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('refreshToken');
    useAuthStore.getState().setPermissions([]);
    useAuthStore.getState().setCurrentUser(null);
  }, []);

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
    <div className={styles.pageRoot}>
      <div className={styles.bgDecor} aria-hidden="true">
        <div className={`${styles.bgGlow} ${styles.bgGlow1}`} />
        <div className={`${styles.bgGlow} ${styles.bgGlow2}`} />
        <div className={styles.bgGrid} />
        <svg className={styles.bgCircuit} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path
            d="M80 160 H200 V280 M360 120 H480 V240 M1080 100 H1200 V220 M200 520 H320 V640 M880 480 H1000 V600"
            stroke="rgba(22, 119, 255, 0.08)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M200 280 L360 200 L520 320 M720 180 L880 260 L1040 140 M320 640 L480 560 L640 680"
            stroke="rgba(22, 119, 255, 0.06)"
            strokeWidth="1"
            fill="none"
          />
          <circle cx="200" cy="280" r="3" fill="rgba(22, 119, 255, 0.2)" />
          <circle cx="480" cy="240" r="3" fill="rgba(22, 119, 255, 0.18)" />
          <circle cx="1200" cy="220" r="3" fill="rgba(22, 119, 255, 0.2)" />
          <circle cx="320" cy="640" r="3" fill="rgba(22, 119, 255, 0.15)" />
        </svg>
        <svg className={styles.bgLines} viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path
            d="M120 200 L320 280 L480 180 M900 120 L1100 200 L1280 320 M200 600 L400 520 L600 680"
            stroke="rgba(22, 119, 255, 0.1)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
        <span className={`${styles.bgNode} ${styles.bgNode1}`} />
        <span className={`${styles.bgNode} ${styles.bgNode2}`} />
        <span className={`${styles.bgNode} ${styles.bgNode3}`} />
        <span className={`${styles.bgNode} ${styles.bgNode4}`} />
        <span className={`${styles.bgCube} ${styles.bgCube1}`} />
        <span className={`${styles.bgCube} ${styles.bgCube2}`} />
        <span className={`${styles.bgCube} ${styles.bgCube3}`} />
        <span className={`${styles.bgCube} ${styles.bgCube4}`} />
      </div>

      <header className={styles.topBar}>
        <LogoMarkAnimated className={styles.topLogoImg} />
        <span className={styles.topBrandName}>智联数贸平台</span>
      </header>

      <div className={styles.mainLayout}>
        <section className={styles.brandPanel} aria-label="品牌展示">
          <div className={styles.brandMain}>
            <LogoMainAnimated className={styles.mainLogoImg} />
            <h1 className={styles.platformName}>智联数贸平台</h1>
            <p className={styles.slogan}>智慧互联 · 数贸赋能</p>
          </div>
        </section>

        <section className={styles.formPanel} aria-label="登录">
          <div className={styles.formCard}>
            <h2 className={styles.pageTitle}>系统登录</h2>
            <Form
              form={form}
              className={styles.form}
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
                <Input prefix={<UserOutlined />} placeholder="请输入用户名" />
              </Form.Item>

              <Form.Item
                name="password"
                label="密码"
                rules={[{ required: true, message: '请输入密码' }]}
              >
                <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" />
              </Form.Item>

              <Form.Item className={styles.submitRow}>
                <Button type="primary" htmlType="submit" className={styles.submit} block>
                  登录
                </Button>
              </Form.Item>

              <div className={styles.links}>
                <TypographyLink className={styles.linkMuted} href="#">
                  忘记密码？
                </TypographyLink>
                <span className={styles.linkRight}>
                  <Text className={styles.linkMuted}>还没有账号？</Text>{' '}
                  <Link to="/register" className={styles.linkRegister}>
                    立即注册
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
