import { useCallback, useMemo, useState } from 'react';
import {
  Layout,
  Menu,
  Avatar,
  Button,
  Badge,
  theme as antdTheme,
  ConfigProvider,
  message,
  Dropdown,
  Modal,
  Form,
  Input,
  Select,
  Space,
  Upload,
} from 'antd';
import type { MenuProps } from 'antd';
import {
  DashboardOutlined,
  DatabaseOutlined,
  AppstoreOutlined,
  ImportOutlined,
  ExportOutlined,
  ShoppingOutlined,
  TeamOutlined,
  ShopOutlined,
  UserOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  LogoutOutlined,
  ForkOutlined,
  EditOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ADMIN_PRIMARY, ADMIN_SIDEBAR_BG } from '../constants/adminTheme';
import { DEMO_DISPLAY_NAME_KEY } from '../constants/demoAuth';
import styles from './AdminLayout.module.css';
import request from '../utils/request';

const { Header, Sider, Content } = Layout;

const MENU_PATH_MAP: Record<string, string> = {
  dashboard: '/dashboard',
  inventory: '/dashboard/inventory',
  parts: '/dashboard/parts',
  inbound: '/dashboard/inbound',
  outbound: '/dashboard/outbound',
  orders: '/dashboard/orders',
  customers: '/dashboard/customers',
  suppliers: '/dashboard/suppliers',
  users: '/dashboard/users',
  settings: '/dashboard/settings',
};

function pathnameToMenuKey(pathname: string): string {
  if (pathname === '/dashboard' || pathname === '/dashboard/') return 'dashboard';
  // split('/') 得到数组，取第一个非空部分
  const rest = pathname.replace(/^\/dashboard\/?/, '').split('/')[0];
  if (!rest) return 'dashboard';
  return rest in MENU_PATH_MAP ? rest : 'dashboard';
}

function getMenuItems(collapsed: boolean): MenuProps['items'] {
  return [
    { key: 'dashboard', icon: <DashboardOutlined />, label: collapsed ? '首页' : '首页 / 数据看板' },
    { key: 'inventory', icon: <DatabaseOutlined />, label: '库存管理' },
    { key: 'parts', icon: <AppstoreOutlined />, label: '配件管理' },
    { key: 'inbound', icon: <ImportOutlined />, label: '入库管理' },
    { key: 'outbound', icon: <ExportOutlined />, label: '出库管理' },
    { key: 'orders', icon: <ShoppingOutlined />, label: '订单管理' },
    { key: 'customers', icon: <TeamOutlined />, label: '客户管理' },
    { key: 'suppliers', icon: <ShopOutlined />, label: '供应商管理' },
    { key: 'users', icon: <UserOutlined />, label: '用户管理' },
    { key: 'settings', icon: <SettingOutlined />, label: '系统设置' },
  ];
}

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { token } = antdTheme.useToken();
  const [collapsed, setCollapsed] = useState(false);
  const [profileModalVisible, setProfileModalVisible] = useState(false);
  const [profileForm] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // 与注册页保持一致的校验规则
  const passwordRules = [
    { min: 8, max: 20, message: '长度8~20位' },
    { pattern: /^(?=.*[A-Za-z])(?=.*\d)/, message: '必须包含字母+数字' },
  ];
  const phoneRules = [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确11位手机号' },
  ];

  // 读取登录用户
  const loginUser = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem('loginUser');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
  }, []);

  const displayName = useMemo(() => {
    if (!loginUser) return '管理员';
    return loginUser.nickName || loginUser.userName || '管理员';
  }, [loginUser]);

  const selectedMenuKey = pathnameToMenuKey(location.pathname);

  // 退出登录
  const handleLogout = useCallback(async () => {
    try {
      await request.post('/sysUser/logout');
      localStorage.removeItem('loginUser');
      sessionStorage.removeItem(DEMO_DISPLAY_NAME_KEY);
      message.success('退出成功');
      navigate('/login', { replace: true });
    } catch (err) {
      message.error('退出失败');
    }
  }, [navigate]);

  // ====================== 【已匹配后端】查询用户详情接口 ======================
  const openProfile = async () => {
    if (!loginUser?.id) return;
    setProfileModalVisible(true);
    setLoading(true);
    try {
      const res = await request.get(`/sysUser/user/${loginUser.id}`);
      const userInfo = res.data; // 后端返回 Result.data
      profileForm.setFieldsValue({
        avatar: userInfo.avatar,
        nickName: userInfo.nickName,
        sex: userInfo.sex,
        age: userInfo.age,
        phone: userInfo.phone,
        email: userInfo.email,
      });
    } catch (err) {
      message.error('获取用户信息失败');
    } finally {
      setLoading(false);
    }
  };

  // ====================== 【已匹配后端】保存用户信息接口 ======================
  const handleProfileSave = async () => {
    try {
      const values = await profileForm.validateFields();
  
      const submitData = {
        nickName: values.nickName,
        sex: values.sex,
        age: values.age,
        phone: values.phone,
        email: values.email,
        avatar: values.avatar,
        ...(values.password ? { password: values.password } : {}),
      };
  
      // 1. 提交保存
      await request.put(`/sysUser/user/${loginUser.id}`, submitData);
  
      // ################################################################
      // ✅ ✅ ✅ 关键：从后端重新拉取最新用户信息 覆盖本地缓存
      // ################################################################
      const res = await request.get(`/sysUser/user/${loginUser.id}`);
      const newUser = res.data;
  
      // 覆盖 localStorage → 这才是右上角显示的东西
      localStorage.setItem('loginUser', JSON.stringify(newUser));
  
      message.success('保存成功');
  
      // 刷新页面（和你点浏览器刷新一模一样）
      window.location.reload();
  
    } catch (err) {
      message.error('保存失败');
    }
  };

  const userMenuItems: MenuProps['items'] = [
    { key: 'profile', icon: <EditOutlined />, label: '个人信息', onClick: openProfile },
    { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', onClick: handleLogout },
  ];

  const siderWidth = collapsed ? 80 : 220;

  const onMenuClick: MenuProps['onClick'] = (e) => {
    const path = MENU_PATH_MAP[e.key];
    if (path) navigate(path);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: ADMIN_PRIMARY,
          fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif",
        },
      }}
    >
      <Layout className={styles.shell} hasSider>
        <Header className={styles.header}>
          <div className={styles.brand}>
            <div className={styles.brandMark}><ForkOutlined /></div>
            <h1 className={styles.brandTitle}>铲车叉车配件门店管理系统</h1>
          </div>
          <div className={styles.headerRight}>
            <span className={styles.userName}>{displayName}</span>
            <Dropdown menu={{ items: userMenuItems }} trigger={['hover']}>
              <Avatar style={{ backgroundColor: token.colorPrimary, cursor: 'pointer' }} icon={<UserOutlined />} />
            </Dropdown>
            <Badge count={0}>
              <Button type="text" icon={<BellOutlined style={{ fontSize: 18 }} />} />
            </Badge>
          </div>
        </Header>

        <Sider
          className={styles.sider}
          width={siderWidth}
          collapsed={collapsed}
          collapsedWidth={80}
          theme="light"
          style={{ background: ADMIN_SIDEBAR_BG, top: 56, position: 'fixed', height: 'calc(100vh - 56px)' }}
          trigger={null}
        >
          <div className={styles.siderInner}>
            <Menu
              mode="inline"
              selectedKeys={[selectedMenuKey]}
              inlineCollapsed={collapsed}
              items={getMenuItems(collapsed)}
              onClick={onMenuClick}
              style={{ borderRight: 0, background: 'transparent', flex: 1 }}
            />
            <Button
              type="text"
              block
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ marginTop: 8 }}
            >
              {!collapsed ? '收起菜单' : ''}
            </Button>
          </div>
        </Sider>

        <Layout className={styles.mainWrap} style={{ marginLeft: siderWidth }}>
          <Content className={styles.content}><Outlet /></Content>
        </Layout>
      </Layout>

      {/* 个人信息弹窗 */}
      <Modal
        title="个人信息"
        open={profileModalVisible}
        onOk={handleProfileSave}
        onCancel={() => setProfileModalVisible(false)}
        width={520}
        confirmLoading={loading}
        destroyOnClose
        maskClosable={false}
      >
        <Form
          form={profileForm}
          layout="vertical"
          labelAlign="left"
          size="middle"
          style={{ marginTop: 4 }}
        >
          <Form.Item label="头像" name="avatar">
            <Upload
              name="avatar"
              listType="picture-card"
              showUploadList={false}
              action="/sysUser/uploadAvatar"
              onChange={(info) => {
                if (info.file.status === 'done') {
                  message.success('头像上传成功');
                  profileForm.setFieldValue('avatar', info.file.response.data);
                }
              }}
            >
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 4, fontSize: 12 }}>点击上传</div>
              </div>
            </Upload>
          </Form.Item>

          <Form.Item label="用户名">
            <Input value={loginUser?.userName} disabled />
          </Form.Item>

          <Form.Item name="nickName" label="昵称">
            <Input placeholder="请输入昵称" />
          </Form.Item>

          <div style={{ display: 'flex', gap: 16 }}>
            <Form.Item name="sex" label="性别" style={{ flex: 1, marginBottom: 16 }}>
              <Select
                style={{ width: '100%' }}
                options={[
                  { label: '未知', value: 0 },
                  { label: '男', value: 1 },
                  { label: '女', value: 2 }
                ]}
              />
            </Form.Item>

            <Form.Item name="age" label="年龄" style={{ flex: 1, marginBottom: 16 }}>
              <Input type="number" placeholder="请输入年龄" />
            </Form.Item>
          </div>

          <Form.Item name="phone" label="手机号" rules={phoneRules}>
            <Input placeholder="请输入手机号" />
          </Form.Item>

          <Form.Item name="email" label="邮箱">
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          <div style={{ height: 10 }} />

          <Form.Item name="password" label="新密码" rules={passwordRules}>
            <Input.Password placeholder="留空则不修改密码" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="确认密码"
            dependencies={['password']}
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password placeholder="再次输入新密码" />
          </Form.Item>
        </Form>
      </Modal>
    </ConfigProvider>
  );
}