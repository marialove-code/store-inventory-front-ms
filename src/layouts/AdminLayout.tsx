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
 * ============================================
 * 后台菜单数据类型
 * ============================================
 */
interface BackendMenu {
  id: number | string;
  permName: string;
  path?: string;
  icon?: string;
  children?: BackendMenu[];
}

/**
 * ============================================
 * 主布局组件
 * ============================================
 */
export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const { token } = antdTheme.useToken();

  /**
   * ============================================
   * 页面状态
   * ============================================
   */

  // 左侧菜单是否收起
  const [collapsed, setCollapsed] = useState(false);

  // 用户信息弹窗
  const [profileModalVisible, setProfileModalVisible] = useState(false);

  // 表单实例
  const [profileForm] = Form.useForm();

  // 弹窗 loading
  const [loading, setLoading] = useState(false);

  // 当前登录用户
  const [loginUser, setLoginUser] = useState<any>(null);

  // 用户信息 loading
  const [userLoading, setUserLoading] = useState(true);

  // 动态菜单
  const [menuItems, setMenuItems] = useState<any[]>([]);

  /**
   * ============================================
   * 获取当前登录用户
   * ============================================
   */
  const loadCurrentUser = async () => {
    try {
      setUserLoading(true);

      const res: any = await request.get('/auth/current');

      const userData = res.data || res;

      setLoginUser(userData);
    } catch (err) {
      message.error('登录已过期，请重新登录');

      navigate('/login', {
        replace: true,
      });
    } finally {
      setUserLoading(false);
    }
  };

  /**
   * ============================================
   * 后台菜单 → Antd Menu 结构
   * ============================================
   */
  const convertBackendMenuToAnt = (
    menus: BackendMenu[],
  ): MenuProps['items'] => {
    return menus.map((item) => {
      /**
       * ============================================
       * 菜单路径处理
       *
       * 后端如果返回：
       * users
       *
       * 自动补全：
       * /dashboard/users
       * ============================================
       */
      const menuPath =
        item.path?.startsWith('/')
          ? item.path
          : `/dashboard/${item.path || item.id}`;

      return {
        key: menuPath,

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
   * 加载动态菜单
   * ============================================
   */
  const loadDynamicMenu = async () => {
    try {
      const res: any = await request.get('/system/menu/all');

      /**
       * 兼容：
       * res.data
       * 或 res
       */
      const data = res.data || res;

      const antMenu = convertBackendMenuToAnt(data);

      setMenuItems(antMenu || []);
    } catch (err) {
      console.error(err);

      message.error('菜单加载失败');
    }
  };

  /**
   * ============================================
   * 页面初始化
   * ============================================
   */
  useEffect(() => {
    loadCurrentUser();

    loadDynamicMenu();
  }, []);

  /**
   * ============================================
   * 显示用户名
   * ============================================
   */
  const displayName = useMemo(() => {
    if (!loginUser) return '管理员';

    return loginUser.nickName || loginUser.userName || '管理员';
  }, [loginUser]);

  /**
   * ============================================
   * 退出登录
   * ============================================
   */
  const handleLogout = useCallback(async () => {
    try {
      await request.post('/auth/logout');

      /**
       * 清除本地缓存
       */
      localStorage.removeItem('loginUser');

      sessionStorage.clear();

      /**
       * 清除 Cookie
       */
      document.cookie =
        'JSESSIONID=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';

      message.success('退出成功');

      navigate('/login', {
        replace: true,
      });
    } catch (err) {
      message.error('退出失败');
    }
  }, [navigate]);

  /**
   * ============================================
   * 打开个人信息弹窗
   * ============================================
   */
  const openProfile = async () => {
    if (!loginUser?.id) return;

    setProfileModalVisible(true);

    setLoading(true);

    try {
      const res: any = await request.get(
        `/sysUser/user/${loginUser.id}`,
      );

      const userInfo = res.data || res;

      /**
       * 表单回填
       */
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

  /**
   * ============================================
   * 保存个人信息
   * ============================================
   */
  const handleProfileSave = async () => {
    try {
      const values = await profileForm.validateFields();

      /**
       * 提交参数
       */
      const submitData = {
        nickName: values.nickName,
        sex: values.sex,
        age: values.age,
        phone: values.phone,
        email: values.email,
        avatar: values.avatar,

        /**
         * 密码为空不提交
         */
        ...(values.password
          ? { password: values.password }
          : {}),
      };

      await request.put(
        `/sysUser/user/${loginUser.id}`,
        submitData,
      );

      /**
       * 重新加载当前用户
       */
      await loadCurrentUser();

      message.success('保存成功');

      setProfileModalVisible(false);
    } catch (err) {
      console.error(err);

      message.error('保存失败');
    }
  };

  /**
   * ============================================
   * 用户下拉菜单
   * ============================================
   */
  const userMenuItems: MenuProps['items'] = [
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
  ];

  /**
   * ============================================
   * 菜单点击
   * ============================================
   */
  const onMenuClick: MenuProps['onClick'] = (e) => {
    navigate(e.key);
  };

  /**
   * ============================================
   * 密码校验规则
   * ============================================
   */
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

  /**
   * ============================================
   * 手机号规则
   * ============================================
   */
  const phoneRules = [
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确手机号',
    },
  ];

  /**
   * ============================================
   * 左侧菜单宽度
   * ============================================
   */
  const siderWidth = collapsed ? 80 : 220;

  /**
   * ============================================
   * 用户信息加载中
   * ============================================
   */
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

          fontFamily:
            "'PingFang SC', 'Microsoft YaHei', sans-serif",
        },
      }}
    >
      <Layout className={styles.shell} hasSider>
        {/* ============================================
             顶部 Header
        ============================================ */}
        <Header className={styles.header}>
          {/* LOGO */}
          <div className={styles.brand}>
            <div className={styles.brandMark}>
              <ForkOutlined />
            </div>

            <h1 className={styles.brandTitle}>
              铲车叉车配件门店管理系统
            </h1>
          </div>

          {/* 右侧区域 */}
          <div className={styles.headerRight}>
            <span className={styles.userName}>
              {displayName}
            </span>

            {/* 用户头像 */}
            <Dropdown
              menu={{
                items: userMenuItems,
              }}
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

            {/* 通知 */}
            <Badge count={0}>
              <Button
                type="text"
                icon={
                  <BellOutlined
                    style={{ fontSize: 18 }}
                  />
                }
              />
            </Badge>
          </div>
        </Header>

        {/* ============================================
             左侧菜单
        ============================================ */}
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
            {/* 动态菜单 */}
            <Menu
              mode="inline"
              inlineCollapsed={collapsed}
              selectedKeys={[location.pathname]}
              items={menuItems}
              onClick={onMenuClick}
              style={{
                borderRight: 0,
                background: 'transparent',
                flex: 1,
              }}
            />

            {/* 收缩按钮 */}
            <Button
              type="text"
              block
              icon={
                collapsed ? (
                  <MenuUnfoldOutlined />
                ) : (
                  <MenuFoldOutlined />
                )
              }
              onClick={() =>
                setCollapsed(!collapsed)
              }
              style={{
                marginTop: 8,
              }}
            >
              {!collapsed ? '收起菜单' : ''}
            </Button>
          </div>
        </Sider>

        {/* ============================================
             主体区域
        ============================================ */}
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

      {/* ============================================
           个人信息弹窗
      ============================================ */}
      <Modal
        title="个人信息"
        open={profileModalVisible}
        onOk={handleProfileSave}
        onCancel={() =>
          setProfileModalVisible(false)
        }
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
          style={{
            marginTop: 4,
          }}
        >
          {/* 头像 */}
          <Form.Item
            label="头像"
            name="avatar"
          >
            <Upload
              name="avatar"
              listType="picture-card"
              showUploadList={false}
              action="/sysUser/uploadAvatar"
              onChange={(info) => {
                if (info.file.status === 'done') {
                  const url =
                    info.file.response?.data;

                  if (url) {
                    profileForm.setFieldValue(
                      'avatar',
                      url,
                    );

                    message.success(
                      '头像上传成功',
                    );
                  }
                }
              }}
            >
              <div>
                <UploadOutlined />

                <div
                  style={{
                    marginTop: 4,
                    fontSize: 12,
                  }}
                >
                  点击上传
                </div>
              </div>
            </Upload>
          </Form.Item>

          {/* 用户名 */}
          <Form.Item label="用户名">
            <Input
              value={loginUser?.userName}
              disabled
            />
          </Form.Item>

          {/* 昵称 */}
          <Form.Item
            name="nickName"
            label="昵称"
          >
            <Input placeholder="请输入昵称" />
          </Form.Item>

          {/* 性别 + 年龄 */}
          <div
            style={{
              display: 'flex',
              gap: 16,
            }}
          >
            <Form.Item
              name="sex"
              label="性别"
              style={{
                flex: 1,
              }}
            >
              <Select
                options={[
                  {
                    label: '未知',
                    value: 0,
                  },
                  {
                    label: '男',
                    value: 1,
                  },
                  {
                    label: '女',
                    value: 2,
                  },
                ]}
              />
            </Form.Item>

            <Form.Item
              name="age"
              label="年龄"
              style={{
                flex: 1,
              }}
            >
              <Input
                type="number"
                placeholder="请输入年龄"
              />
            </Form.Item>
          </div>

          {/* 手机号 */}
          <Form.Item
            name="phone"
            label="手机号"
            rules={phoneRules}
          >
            <Input placeholder="请输入手机号" />
          </Form.Item>

          {/* 邮箱 */}
          <Form.Item
            name="email"
            label="邮箱"
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          {/* 新密码 */}
          <Form.Item
            name="password"
            label="新密码"
            rules={passwordRules}
          >
            <Input.Password placeholder="留空则不修改密码" />
          </Form.Item>

          {/* 确认密码 */}
          <Form.Item
            name="confirmPassword"
            label="确认密码"
            dependencies={['password']}
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (
                    !value ||
                    getFieldValue('password') ===
                      value
                  ) {
                    return Promise.resolve();
                  }

                  return Promise.reject(
                    new Error('两次输入密码不一致'),
                  );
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