import { useCallback, useMemo, useState, useEffect } from 'react';

import {
  Layout,
  Menu,
  Avatar,
  Button,
  Badge,
  message,
  Modal,
  Form,
  Input,
  Select,
  Upload,
} from 'antd';

import type { MenuProps } from 'antd';
import type { MenuInfo } from 'rc-menu/lib/interface';

import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  LogoutOutlined,
  ReloadOutlined,
  UploadOutlined,
  MoonOutlined,
  SunOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { AiChatFloat } from '@/components/ai';

import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import ImgCrop from 'antd-img-crop';

import { APP_TITLE } from '@/constants';
import useAuthStore from '@/store';
import { normalizePermissions } from '@/utils/permission';
import { resolveUploadUrl } from '@/utils/common';
import styles from './AdminLayout.module.css';
import { authApi, menuApi, notifyApiError, userApi } from '@/api';
import { LoginUserContext, ProfileModalContext, type ProfileFormInitialValues } from '@/contexts';
import { HeaderBrand } from '@/components/brand';
import useThemeStore from '@/store/useThemeStore';
import { resolveMenuIcon } from './menuIcons';

const { Header, Sider, Content } = Layout;

interface BackendMenu {
  id: number | string;
  permName: string;
  path?: string;
  icon?: string;
  children?: BackendMenu[];
}

const passwordRules = [
  { min: 8, max: 20, message: '密码长度必须8~20位' },
  { pattern: /^(?=.*[A-Za-z])(?=.*\d).+$/, message: '密码必须包含字母和数字' },
];

const phoneRules = [
  { pattern: /^1[3-9]\d{9}$/, message: '请输入正确手机号' },
];

// ====================== 修复 1：清空 baseUrl ======================
const AVATAR_CONFIG = {
  accept: '.png,.jpg,.jpeg,.gif',
  maxSize: 2 * 1024 * 1024,
  cropWidth: 200,
  cropHeight: 200,
  baseUrl: '', // ✅ 这里清空，本地 + 线上通用
};

/** 后端菜单 path 与前端路由不一致时的映射（改路由后菜单库可能仍是旧 path） */
const MENU_PATH_ALIAS: Record<string, string> = {
  'goods/list': 'goods/product/list',
  'shop/Products': 'shop/products',
  'shop/products': 'shop/products',
  'shop/sales': 'shop/records',
};

const resolveMenuPath = (menuKey: string) => MENU_PATH_ALIAS[menuKey] ?? menuKey;

function findMenuItem(items: MenuProps['items'], key: string): NonNullable<MenuProps['items']>[number] | null {
  if (!items) return null;
  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    if ('key' in item && String(item.key) === key) return item;
    if ('children' in item && item.children?.length) {
      const found = findMenuItem(item.children, key);
      if (found) return found;
    }
  }
  return null;
}

/** 当前 URL 对应应高亮的菜单 key（与后端 menu.path 一致） */
const resolveMenuSelectedKey = (pathname: string) => {
  const path = pathname.replace(/^\/+|\/+$/g, '');
  const aliasEntry = Object.entries(MENU_PATH_ALIAS).find(([, route]) => route === path);
  return aliasEntry ? aliasEntry[0] : path;
};

const convertBackendMenuToAnt = (menus: BackendMenu[]): MenuProps['items'] => {
  return menus.map((item) => {
    const rawPath = item.path || String(item.id);
    const cleanedPath = rawPath.replace(/^\/+|\/+$/g, '');
    return {
      key: cleanedPath,
      label: item.permName,
      icon: resolveMenuIcon(cleanedPath, item.icon),
      children: item.children?.length ? convertBackendMenuToAnt(item.children) : undefined,
    };
  });
};

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { mode: themeMode, toggleMode: toggleTheme } = useThemeStore();

  const [collapsed, setCollapsed] = useState(false);
  const [profileModalVisible, setProfileModalVisible] = useState(false);
  const [profileForm] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [loginUser, setLoginUser] = useState<any>(null);
  const [userLoading, setUserLoading] = useState(true);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [avatarUrl, setAvatarUrl] = useState('');
  const [openKeys, setOpenKeys] = useState<string[]>([]);

  const loadCurrentUser = useCallback(async () => {
    try {
      setUserLoading(true);
      const res: any = await authApi.getCurrent();
      const userData = res.data || res;

      if (userData.code === 1002 || userData.code === 1109) {
        navigate('/login', { replace: true });
        return;
      }

      if (userData.permissions?.length) {
        useAuthStore.getState().setPermissions(normalizePermissions(userData.permissions));
        useAuthStore.getState().setCurrentUser({
          id: userData.id,
          userName: userData.userName,
          nickName: userData.nickName,
          avatar: userData.avatar,
          roles: userData.roles || [],
          permissions: normalizePermissions(userData.permissions),
        });
      }

      setLoginUser({
        id: userData.id,
        userName: userData.userName,
        nickName: userData.nickName,
        avatar: userData.avatar,
        roleIds: userData.roleIds || [],
      });

    } catch (err) {
      console.error('获取用户信息失败:', err);
      navigate('/login', { replace: true });
    } finally {
      setUserLoading(false);
    }
  }, [navigate]);

  const loadDynamicMenu = useCallback(async () => {
    try {
      const res: any = await menuApi.getAll();
      const data = res.data || res;
      const antMenu = convertBackendMenuToAnt(data);
      setMenuItems(antMenu || []);
      setOpenKeys((antMenu || []).map((item: any) => item.key));
    } catch (err) {
      console.error('菜单加载失败', err);
    }
  }, []);

  useEffect(() => {
    if (loginUser) return;
    loadCurrentUser().then(() => {
      if (sessionStorage.getItem('token')) loadDynamicMenu();
    });
  }, [loadCurrentUser, loadDynamicMenu, loginUser]);

  const displayName = useMemo(() => {
    if (!loginUser) return '管理员';
    return loginUser.nickName || loginUser.userName || '管理员';
  }, [loginUser]);

  const handleLogout = useCallback(async () => {
    try {
      await authApi.logout();
      localStorage.clear();
      sessionStorage.clear();
      document.cookie = 'JSESSIONID=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
      message.success('退出成功');
      navigate('/login', { replace: true });
    } catch (err: unknown) {
      notifyApiError(err, '退出失败');
    }
  }, [navigate]);

  const beforeAvatarUpload = useCallback((file: File) => {
    const isAllowedFormat = AVATAR_CONFIG.accept.split(',').some(type => file.name.toLowerCase().endsWith(type));
    if (!isAllowedFormat) { message.error(`只允许上传 ${AVATAR_CONFIG.accept}`); return false; }
    const isLtMaxSize = file.size <= AVATAR_CONFIG.maxSize;
    if (!isLtMaxSize) { message.error(`不能超过 ${AVATAR_CONFIG.maxSize / 1024 / 1024}MB`); return false; }
    return true;
  }, []);

  const customUploadRequest = useCallback(async ({ file, onSuccess, onError }: any) => {
    const formData = new FormData();
    formData.append('avatar', file);
    try {
      const res: any = await userApi.uploadAvatar(formData);
      const avatarPath = res.data || res;
      onSuccess(avatarPath);
      profileForm.setFieldValue('avatar', avatarPath);
      setAvatarUrl(avatarPath);
      message.success('头像上传成功');
    } catch (err: unknown) {
      onError(err);
      notifyApiError(err, '头像上传失败');
    }
  }, [profileForm]);

  const openProfile = useCallback(async (initial?: ProfileFormInitialValues) => {
    if (!loginUser?.id) return;
    setProfileModalVisible(true);
    profileForm.resetFields();
    profileForm.setFieldsValue({ password: undefined, confirmPassword: undefined });

    if (initial) {
      profileForm.setFieldsValue(initial);
      setAvatarUrl(initial.avatar || '');
      return;
    }

    setLoading(true);
    try {
      const res: any = await userApi.getById(loginUser.id);
      const userInfo = res.data || res;
      profileForm.setFieldsValue(userInfo);
      setAvatarUrl(userInfo.avatar || '');
    } catch (err: unknown) {
      notifyApiError(err, '获取用户信息失败');
    } finally {
      setLoading(false);
    }
  }, [loginUser?.id, profileForm]);

  const handleProfileSave = useCallback(async () => {
    try {
      const values = await profileForm.validateFields();
      const submitData = { ...values };
      if (!submitData.password) delete submitData.password;
      await userApi.update(loginUser.id, submitData);
      await loadCurrentUser();
      window.dispatchEvent(new Event('profile:basic-updated'));
      message.success('保存成功');
      setProfileModalVisible(false);
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      notifyApiError(err, '保存失败');
    }
  }, [loginUser?.id, profileForm, loadCurrentUser]);

  const onMenuClick: MenuProps['onClick'] = useCallback(
    (e: MenuInfo) => {
      const key = String(e.key);
      const item = findMenuItem(menuItems, key);
      // 目录菜单（M 类型，有子菜单）仅展开/收起，不跳转页面
      if (item && 'children' in item && item.children?.length) return;

      const target = resolveMenuPath(key);
      navigate(`/${target}`);
    },
    [navigate, menuItems]
  );

  const siderWidth = useMemo(() => (collapsed ? 80 : 220), [collapsed]);
  const currentSelectedKey = useMemo(
    () => resolveMenuSelectedKey(location.pathname),
    [location.pathname]
  );

  useEffect(() => {
    document.title = APP_TITLE;
  }, [location.pathname]);

  if (userLoading) {
    return <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>加载用户信息中...</div>;
  }

  return (
    <>
    <Layout className={`${styles.shell} saas-app`} hasSider>
        <Header className={styles.header}>
          <div className={styles.brand}>
            <HeaderBrand />
          </div>
          <div className={styles.headerRight}>
            <div className={styles.headerRightLeft}>
              <Avatar
                size={32}
                className={styles.headerAvatar}
                icon={<UserOutlined />}
                src={
                  loginUser?.avatar
                    ? `${resolveUploadUrl(loginUser.avatar) ?? loginUser.avatar}?t=${Date.now()}`
                    : undefined
                }
              />
              <span className={styles.userName}>{displayName}</span>
            </div>
            <div className={styles.headerRightActions}>
              <Button
                type="text"
                className={`${styles.headerIconBtn} ${styles.headerRefreshBtn}`}
                icon={<ReloadOutlined />}
                title="刷新"
                aria-label="刷新"
              />
              <Button
                type="text"
                className={`${styles.headerIconBtn} ${styles.headerThemeBtn}`}
                icon={themeMode === 'dark' ? <MoonOutlined /> : <SunOutlined />}
                onClick={toggleTheme}
                title={themeMode === 'dark' ? '切换为浅色模式' : '切换为深色模式'}
                aria-label={themeMode === 'dark' ? '切换为浅色模式' : '切换为深色模式'}
              />
              <Badge count={0}>
                <Button
                  type="text"
                  className={`${styles.headerIconBtn} ${styles.headerBellBtn}`}
                  icon={<BellOutlined />}
                />
              </Badge>
              <Button
                type="text"
                className={styles.logoutBtn}
                icon={<LogoutOutlined />}
                onClick={handleLogout}
              >
                退出
              </Button>
            </div>
          </div>
        </Header>

        <Sider
          className={styles.sider}
          width={siderWidth}
          collapsed={collapsed}
          collapsedWidth={80}
          trigger={null}
          theme="light"
        >
          <div className={styles.siderInner}>
            <div className={`${styles.menuScroll} saas-scroll saas-sider-scroll`}>
              <Menu
                className={styles.sideMenu}
                mode="inline"
                inlineCollapsed={collapsed}
                openKeys={collapsed ? [] : openKeys}
                onOpenChange={keys => setOpenKeys(keys as string[])}
                selectedKeys={[currentSelectedKey]}
                items={menuItems}
                onClick={onMenuClick}
                style={{ borderRight: 0, background: 'transparent' }}
              />
            </div>
            <Button type="text" block icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} onClick={() => setCollapsed(!collapsed)} style={{ marginTop: 8 }}>
              {!collapsed ? '收起菜单' : ''}
            </Button>
          </div>
        </Sider>

        <Layout className={styles.mainWrap} style={{ marginLeft: siderWidth }}>
          <Content className={`${styles.content} saas-scroll saas-content-enter`}>
            <ProfileModalContext.Provider value={openProfile}>
              <LoginUserContext.Provider value={loginUser}>
                <Outlet />
              </LoginUserContext.Provider>
            </ProfileModalContext.Provider>
          </Content>
        </Layout>
      </Layout>

      <Modal title="个人信息" open={profileModalVisible} onOk={handleProfileSave} onCancel={() => setProfileModalVisible(false)} width={520} confirmLoading={loading} destroyOnClose maskClosable={false}>
        <Form form={profileForm} layout="vertical" size="middle" style={{ marginTop: 4 }}>
          <Form.Item label="头像" name="avatar">
            <div className={styles.avatarUploadWrapper} style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
              <ImgCrop rotationSlider aspect={1} cropShape="round" showGrid={false}>
                <Upload name="avatar" showUploadList={false} accept={AVATAR_CONFIG.accept} beforeUpload={beforeAvatarUpload} customRequest={customUploadRequest}>
                  <div style={{ width: 140, height: 140, borderRadius: '50%', overflow: 'hidden', position: 'relative', cursor: 'pointer', border: '1px solid #d9d9d9', background: '#fafafa' }}>
                    {avatarUrl ? (
                      <>
                        {/* ====================== 修复 3：去掉 /api + baseUrl ====================== */}
                        <img src={resolveUploadUrl(avatarUrl) ?? avatarUrl} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div className={styles.avatarMask} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.38)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', opacity: 0, transition: 'opacity 0.25s ease', borderRadius: '50%' }}>
                          <UploadOutlined style={{ fontSize: 26, marginBottom: 6 }} />
                          <div style={{ fontSize: 13, fontWeight: 500 }}>更换头像</div>
                        </div>
                      </>
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
                        <UploadOutlined style={{ fontSize: 32 }} />
                        <div style={{ marginTop: 10, fontSize: 14 }}>点击上传</div>
                      </div>
                    )}
                  </div>
                </Upload>
              </ImgCrop>
            </div>
          </Form.Item>

          <Form.Item label="用户名"><Input value={loginUser?.userName} disabled /></Form.Item>
          <Form.Item name="nickName" label="昵称"><Input placeholder="请输入昵称" /></Form.Item>
          <div style={{ display: 'flex', gap: 16 }}>
            <Form.Item name="sex" label="性别" style={{ flex: 1 }}>
              <Select options={[{ label: '未知', value: 0 }, { label: '男', value: 1 }, { label: '女', value: 2 }]} />
            </Form.Item>
            <Form.Item name="age" label="年龄" style={{ flex: 1 }}><Input type="number" placeholder="请输入年龄" /></Form.Item>
          </div>
          <Form.Item name="phone" label="手机号" rules={phoneRules}><Input placeholder="请输入手机号" /></Form.Item>
          <Form.Item name="email" label="邮箱"><Input placeholder="请输入邮箱" /></Form.Item>
          <Form.Item name="password" label="新密码" rules={passwordRules}><Input.Password placeholder="留空则不修改密码" /></Form.Item>
          <Form.Item name="confirmPassword" label="确认密码" dependencies={['password']} rules={[({ getFieldValue }) => ({ validator(_, value) { if (!value || getFieldValue('password') === value) return Promise.resolve(); return Promise.reject('两次密码不一致'); } })]}><Input.Password placeholder="再次输入密码" /></Form.Item>
        </Form>
      </Modal>

      <AiChatFloat />
    </>
  );
}