import { useCallback, useMemo, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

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
import type { MenuInfo } from 'rc-menu/lib/interface';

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
  HomeOutlined,
  MonitorOutlined,
  InboxOutlined,
} from '@ant-design/icons';

import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import { ADMIN_PRIMARY, ADMIN_SIDEBAR_BG } from '../constants/adminTheme';
import styles from './AdminLayout.module.css';
import request from '../utils/request';

const { Header, Sider, Content } = Layout;

/**
 * ============================================
 * 图标映射（后端 icon 字段 → Antd Icon）
 * ============================================
 */
const iconMap: Record<string, ReactNode> = {
  home: <HomeOutlined />,
  system: <SettingOutlined />,
  goods: <AppstoreOutlined />,
  stock: <InboxOutlined />,
  order: <ShoppingOutlined />,
  monitor: <MonitorOutlined />,
  user: <UserOutlined />,
  dashboard: <DashboardOutlined />,
  inventory: <DatabaseOutlined />,
  parts: <AppstoreOutlined />,
  inbound: <ImportOutlined />,
  outbound: <ExportOutlined />,
  customers: <TeamOutlined />,
  suppliers: <ShopOutlined />,
  settings: <SettingOutlined />,
};

/**
 * 后台菜单数据类型
 */
interface BackendMenu {
  id: number | string;
  permName: string;
  path?: string;
  icon?: string;
  children?: BackendMenu[];
}

const passwordRules = [
  {
    min: 8,
    max: 20,
    message: '密码长度必须8~20位',
  },
  {
    pattern: /^(?=.*[A-Za-z])(?=.*\d).+$/,
    message: '密码必须包含字母和数字',
  },
];

const phoneRules = [
  {
    pattern: /^1[3-9]\d{9}$/,
    message: '请输入正确手机号',
  },
];

/**
 * 【优化后】清洗菜单路径，使其跟 App.tsx 路由表的子路径完全一致
 */
const convertBackendMenuToAnt = (
  menus: BackendMenu[],
): MenuProps['items'] => {
  return menus.map((item) => {
    let rawPath = item.path || String(item.id);

    // 统一清洗：去掉开头和结尾的所有斜杠，变成标准的相对路径形式 "system/user"
    const cleanedPath = rawPath.replace(/^\/+|\/+$/g, '');

    return {
      // 用不带斜杠的标准路径作为 key，防止高亮检测冲突
      key: cleanedPath, 
      label: item.permName,
      icon: iconMap[item.icon || ''] || <AppstoreOutlined />,
      children:
        item.children && item.children.length > 0
          ? convertBackendMenuToAnt(item.children)
          : undefined,
    };
  });
};

/**
 * ============================================
 * 主布局组件
 * ============================================
 */
export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const { token } = antdTheme.useToken();

  const [collapsed, setCollapsed] = useState(false);
  const [profileModalVisible, setProfileModalVisible] = useState(false);
  const [profileForm] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [loginUser, setLoginUser] = useState<any>(null);
  const [userLoading, setUserLoading] = useState(true);
  const [menuItems, setMenuItems] = useState<any[]>([]);

  /**
   * 获取当前登录用户
   */
  const loadCurrentUser = useCallback(async () => {
    try {
      setUserLoading(true);
      const res: any = await request.get('/auth/current');
      const userData = res.data || res;
      setLoginUser(userData);
    } catch (err) {
      navigate('/login', { replace: true });
    } finally {
      setUserLoading(false);
    }
  }, [navigate]);

  /**
   * 加载动态菜单
   */
  const loadDynamicMenu = useCallback(async () => {
    try {
      const res: any = await request.get('/system/menu/all');
      const data = res.data || res;
      const antMenu = convertBackendMenuToAnt(data);
      setMenuItems(antMenu || []);
    } catch (err) {
      console.error('菜单加载失败', err);
    }
  }, []);

  /**
   * 页面初始化
   */
  useEffect(() => {
    // 如果已经有用户信息，不再重复加载
    if (loginUser) return;
    
    loadCurrentUser().then(() => {
      if (sessionStorage.getItem('token')) {
        loadDynamicMenu();
      }
    });
  }, [loadCurrentUser, loadDynamicMenu, loginUser]);

  /**
   * 显示用户名
   */
  const displayName = useMemo(() => {
    if (!loginUser) return '管理员';
    return loginUser.nickName || loginUser.userName || '管理员';
  }, [loginUser]);

  /**
   * 退出登录
   */
  const handleLogout = useCallback(async () => {
    try {
      await request.post('/auth/logout');
      localStorage.removeItem('loginUser');
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      sessionStorage.clear();
      document.cookie =
        'JSESSIONID=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
      message.success('退出成功');
      navigate('/login', { replace: true });
    } catch (err) {
      message.error('退出失败');
    }
  }, [navigate]);

  /**
   * 打开个人信息弹窗
   */
  const openProfile = useCallback(async () => {
    if (!loginUser?.id) return;
    setProfileModalVisible(true);
    setLoading(true);
    try {
      const res: any = await request.get(`/sysUser/user/${loginUser.id}`);
      const userInfo = res.data || res;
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
  }, [loginUser?.id, profileForm]);

  /**
   * 保存个人信息
   */
  const handleProfileSave = useCallback(async () => {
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
      await request.put(`/sysUser/user/${loginUser.id}`, submitData);
      await loadCurrentUser();
      message.success('保存成功');
      setProfileModalVisible(false);
    } catch (err) {
      console.error(err);
      message.error('保存失败');
    }
  }, [loginUser?.id, profileForm, loadCurrentUser]);

  const userMenuItems: MenuProps['items'] = useMemo(
    () => [
      {
        key: 'profile',
        icon: <EditOutlined />,
        label: '个人信息',
        onClick: openProfile,
      },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: '退出登录',
        onClick: handleLogout,
      },
    ],
    [openProfile, handleLogout],
  );

  /**
   * 【核心修复】菜单点击事件：硬核拦截、清洗路径
   */
  const onMenuClick: MenuProps['onClick'] = useCallback(
    (e: MenuInfo) => {
      console.log('点击菜单，准备 navigate 到:', e.key);
      navigate(e.key);
      console.log('navigate 调用完成，当前路径:', location.pathname);
    },
    [navigate, location.pathname],
  );

  /**
   * 左侧菜单宽度
   */
  const siderWidth = useMemo(
    () => (collapsed ? 80 : 220),
    [collapsed],
  );

  /**
   * 【核心修复】根据当前浏览器 pathname 反向映射，清洗掉开头的斜杠用于高亮选中
   */
  const currentSelectedKey = useMemo(() => {
    return location.pathname.replace(/^\//, '');
  }, [location.pathname]);

  if (userLoading) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        加载用户信息中...
      </div>
    );
  }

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
        {/* 顶部 Header */}
        <Header className={styles.header}>
          <div className={styles.brand}>
            <div className={styles.brandMark}>
              <ForkOutlined />
            </div>
            <h1 className={styles.brandTitle}>
              铲车叉车配件门店管理系统
            </h1>
          </div>

          <div className={styles.headerRight}>
            <span className={styles.userName}>{displayName}</span>

            <Dropdown
              menu={{ items: userMenuItems }}
              trigger={['hover']}
            >
              <Avatar
                style={{
                  backgroundColor: token.colorPrimary,
                  cursor: 'pointer',
                }}
                icon={<UserOutlined />}
              />
            </Dropdown>

            <Badge count={0}>
              <Button
                type="text"
                icon={<BellOutlined style={{ fontSize: 18 }} />}
              />
            </Badge>
          </div>
        </Header>

        {/* 左侧菜单 */}
        <Sider
          className={styles.sider}
          width={siderWidth}
          collapsed={collapsed}
          collapsedWidth={80}
          trigger={null}
          theme="light"
          style={{
            background: ADMIN_SIDEBAR_BG,
            top: 56,
            position: 'fixed',
            height: 'calc(100vh - 56px)',
          }}
        >
          <div className={styles.siderInner}>
            <Menu
              mode="inline"
              inlineCollapsed={collapsed}
              // 【修复点】使用不带斜杠的键进行无冲突匹配
              selectedKeys={[currentSelectedKey]}
              items={menuItems}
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
              icon={
                collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />
              }
              onClick={() => setCollapsed(!collapsed)}
              style={{ marginTop: 8 }}
            >
              {!collapsed ? '收起菜单' : ''}
            </Button>
          </div>
        </Sider>

        {/* 主体区域 */}
        <Layout
          className={styles.mainWrap}
          style={{ marginLeft: siderWidth }}
        >
          <Content className={styles.content}>
            <Outlet />
          </Content>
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
          size="middle"
          labelAlign="left"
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
                  const url = info.file.response?.data;
                  if (url) {
                    profileForm.setFieldValue('avatar', url);
                    message.success('头像上传成功');
                  }
                }
              }}
            >
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 4, fontSize: 12 }}>
                  点击上传
                </div>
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
            <Form.Item name="sex" label="性别" style={{ flex: 1 }}>
              <Select
                options={[
                  { label: '未知', value: 0 },
                  { label: '男', value: 1 },
                  { label: '女', value: 2 },
                ]}
              />
            </Form.Item>

            <Form.Item name="age" label="年龄" style={{ flex: 1 }}>
              <Input type="number" placeholder="请输入年龄" />
            </Form.Item>
          </div>

          <Form.Item name="phone" label="手机号" rules={phoneRules}>
            <Input placeholder="请输入手机号" />
          </Form.Item>

          <Form.Item name="email" label="邮箱">
            <Input placeholder="请输入邮箱" />
          </Form.Item>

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
            <Input.Password placeholder="再次输入密码" />
          </Form.Item>
        </Form>
      </Modal>
    </ConfigProvider>
  );
}