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

  // 1. 改成获取 nickName
  const displayName = useMemo(() => {
    if (typeof window === 'undefined') return '管理员';
    const user = localStorage.getItem('loginUser');
    if (user) {
      const userInfo = JSON.parse(user);
      return userInfo.nickName || userInfo.userName || '管理员';
    }
    return sessionStorage.getItem(DEMO_DISPLAY_NAME_KEY) || '管理员';
  }, []);

  const selectedMenuKey = pathnameToMenuKey(location.pathname);

  const handleLogout = useCallback(async () => {
    try {
      await request.post('/sysUser/logout');
      sessionStorage.removeItem(DEMO_DISPLAY_NAME_KEY);
      localStorage.removeItem('loginUser');
      message.success('退出登录成功');
      void navigate('/login', { replace: true });
    } catch (err) {
      message.error('退出登录失败，请稍后重试');
      console.error('退出异常：', err);
    }
  }, [navigate]);

  // 头像下拉菜单
  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <EditOutlined />,
      label: '个人信息',
      onClick: () => {
        // 打开个人信息弹窗，并加载当前用户数据
        const user = JSON.parse(localStorage.getItem('loginUser') || '{}');
        profileForm.setFieldsValue({
          nickName: user.nickName,
          sex: user.sex,
          age: user.age,
          phone: user.phone,
          email: user.email,
        });
        setProfileModalVisible(true);
      },
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout,
    },
  ];

  const siderWidth = collapsed ? 80 : 220;

  const onMenuClick: MenuProps['onClick'] = (e) => {
    const path = MENU_PATH_MAP[e.key];
    if (path) void navigate(path);
  };

  // 保存个人信息
  const handleProfileSave = async () => {
    try {
      const values = await profileForm.validateFields();
      const user = JSON.parse(localStorage.getItem('loginUser') || '{}');
      await request.put(`/sysUser/user/${user.id}`, values);
      message.success('个人信息更新成功');
      setProfileModalVisible(false);
      // 更新本地缓存
      const updatedUser = { ...user, ...values };
      localStorage.setItem('loginUser', JSON.stringify(updatedUser));
    } catch (err) {
      message.error('保存失败，请检查输入');
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: ADMIN_PRIMARY,
          fontFamily: "'PingFang SC', 'Microsoft YaHei', -apple-system, sans-serif",
        },
      }}
    >
      <Layout className={styles.shell} hasSider>
        <Header className={styles.header}>
          <div className={styles.brand}>
            <div className={styles.brandMark} aria-hidden>
              <ForkOutlined />
            </div>
            <h1 className={styles.brandTitle}>铲车叉车配件门店管理系统</h1>
          </div>
          <div className={styles.headerRight}>
            <span className={styles.userName}>{displayName}</span>

            {/* 2. 头像改为 Dropdown，去掉独立的退出登录按钮 */}
            <Dropdown menu={{ items: userMenuItems }} trigger={['hover']} placement="bottomRight">
              <Avatar
                style={{ backgroundColor: token.colorPrimary, cursor: 'pointer' }}
                icon={<UserOutlined />}
                size="default"
              />
            </Dropdown>

            <Badge count={3} size="small">
              <Button type="text" icon={<BellOutlined style={{ fontSize: 18, color: '#4e5969' }} />} aria-label="消息通知" />
            </Badge>
          </div>
        </Header>

        <Sider
          className={styles.sider}
          width={siderWidth}
          collapsed={collapsed}
          collapsedWidth={80}
          theme="light"
          style={{
            background: ADMIN_SIDEBAR_BG,
            top: 56,
            position: 'fixed',
            height: 'calc(100vh - 56px)',
          }}
          trigger={null}
        >
          <div className={styles.siderInner}>
            <Menu
              mode="inline"
              selectedKeys={[selectedMenuKey]}
              inlineCollapsed={collapsed}
              items={getMenuItems(collapsed)}
              onClick={onMenuClick}
              style={{
                borderRight: 0,
                background: 'transparent',
                flex: 1,
              }}
            />
            <Button
              type="text"
              block
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed((c) => !c)}
              style={{ color: '#4e5969', marginTop: 8 }}
            >
              {!collapsed ? '收起菜单' : ''}
            </Button>
          </div>
        </Sider>

        <Layout
          className={styles.mainWrap}
          style={{
            marginLeft: siderWidth,
          }}
        >
          <Content className={styles.content}>
            <Outlet />
          </Content>
        </Layout>
      </Layout>

      {/* 3. 个人信息弹窗 */}
      <Modal
        title="个人信息"
        open={profileModalVisible}
        onOk={handleProfileSave}
        onCancel={() => setProfileModalVisible(false)}
        width={500}
        destroyOnClose
      >
        <Form form={profileForm} layout="vertical">
          {/* 头像上传 */}
          <Form.Item label="头像">
            <Upload
              name="avatar"
              listType="picture-card"
              className="avatar-uploader"
              showUploadList={false}
              action="/sysUser/uploadAvatar"
              headers={{ Authorization: localStorage.getItem('token') || '' }}
              onChange={(info) => {
                if (info.file.status === 'done') {
                  message.success('头像上传成功');
                  profileForm.setFieldValue('avatar', info.file.response.url);
                }
              }}
            >
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>上传头像</div>
              </div>
            </Upload>
          </Form.Item>

          {/* 用户名（不可修改） */}
          <Form.Item label="用户名">
            <Input value={JSON.parse(localStorage.getItem('loginUser') || '{}').userName} disabled />
          </Form.Item>

          <Form.Item name="nickName" label="昵称">
            <Input placeholder="请输入昵称" />
          </Form.Item>

          <Form.Item name="sex" label="性别">
            <Select options={[{ label: '未知', value: 0 }, { label: '男', value: 1 }, { label: '女', value: 2 }]} />
          </Form.Item>

          <Form.Item name="age" label="年龄">
            <Input type="number" placeholder="请输入年龄" />
          </Form.Item>

          <Form.Item name="phone" label="手机号">
            <Input placeholder="请输入手机号" />
          </Form.Item>

          <Form.Item name="email" label="邮箱">
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          {/* 密码修改（可选） */}
          <Form.Item label="新密码" name="password">
            <Input.Password placeholder="留空则不修改密码" />
          </Form.Item>

          <Form.Item
            label="确认密码"
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password placeholder="请再次输入新密码" />
          </Form.Item>
        </Form>
      </Modal>
    </ConfigProvider>
  );
}