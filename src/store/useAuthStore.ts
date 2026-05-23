import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 定义用户信息类型（和你登录接口返回的结构一致）
interface CurrentUser {
  id: string;
  userName: string;
  nickName: string;
  avatar?: string;
  roles: string[];
  permissions: string[];
}

// 定义状态类型
interface AuthStoreType {
  permissions: string[];
  currentUser: CurrentUser | null;

  setPermissions: (list: string[]) => void;
  clearPermissions: () => void;

  // 👇 这里改成允许传 null，就不报错了
  setCurrentUser: (user: CurrentUser | null) => void;
  clearCurrentUser: () => void;
}

// 创建 Zustand 仓库 + 持久化 persist
const useAuthStore = create<AuthStoreType>()(
  persist(
    (set) => ({
      permissions: [],
      currentUser: null,

      setPermissions: (list) =>
        set({
          permissions: list,
        }),

      clearPermissions: () =>
        set({
          permissions: [],
        }),

      // 👇 支持传 null
      setCurrentUser: (user) =>
        set({
          currentUser: user,
        }),

      clearCurrentUser: () =>
        set({
          currentUser: null,
        }),
    }),
    {
      name: 'auth-permissions',
    }
  )
);

export default useAuthStore;