import { useCallback, useMemo, useState } from 'react';
import {
  Layout,
  Menu,
  Avatar,
  Button,
  Badge,
  theme as antdTheme,
  ConfigProvider,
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
} from '@ant-design/icons';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ADMIN_PRIMARY, ADMIN_SIDEBAR_BG } from '../constants/adminTheme';
import { DEMO_DISPLAY_NAME_KEY } from '../constants/demoAuth';
import styles from './AdminLayout.module.css';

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

/**
 * 企业级标准中后台壳层：固定顶栏 + 可折叠侧栏 + 内容区（Outlet）
 */
export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { token } = antdTheme.useToken();
  const [collapsed, setCollapsed] = useState(false);

  const displayName = useMemo(() => {
    if (typeof window === 'undefined') return '管理员';
    return sessionStorage.getItem(DEMO_DISPLAY_NAME_KEY) || '管理员';
  }, []);

  const selectedMenuKey = pathnameToMenuKey(location.pathname);

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem(DEMO_DISPLAY_NAME_KEY);
    void navigate('/login', { replace: true });
  }, [navigate]);

  const siderWidth = collapsed ? 80 : 220;

  const onMenuClick: MenuProps['onClick'] = (e) => {
    const path = MENU_PATH_MAP[e.key];
    if (path) void navigate(path);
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
            <Avatar style={{ backgroundColor: token.colorPrimary }} icon={<UserOutlined />} size="default" />
            <Badge count={3} size="small">
              <Button type="text" icon={<BellOutlined style={{ fontSize: 18, color: '#4e5969' }} />} aria-label="消息通知" />
            </Badge>
            <Button type="primary" ghost icon={<LogoutOutlined />} onClick={handleLogout}>
              退出登录
            </Button>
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
              styles={{
                item: {
                  borderRadius: 8,
                  marginInline: 8,
                  marginBlock: 2,
                  width: 'auto',
                  color: '#354052',
                },
                itemSelected: {
                  background: `${ADMIN_PRIMARY} !important`,
                  color: '#fff !important',
                  fontWeight: 500,
                },
                itemHover: {
                  color: ADMIN_PRIMARY,
                },
                itemActive: {
                  background: 'rgba(22, 93, 255, 0.08)',
                },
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
    </ConfigProvider>
  );
}
