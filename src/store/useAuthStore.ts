// src/store/useAuthStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // 👈 只加这一行

// 定义状态类型
interface AuthStoreType {
  permissions: string[];
  setPermissions: (list: string[]) => void;
  clearPermissions: () => void;
}

// 创建 Zustand 仓库 + 持久化 persist
const useAuthStore = create<AuthStoreType>()(
  persist(
    (set) => ({
      permissions: [],

      setPermissions: (list) =>
        set({
          permissions: list,
        }),

      clearPermissions: () =>
        set({
          permissions: [],
        }),
    }),
    {
      name: 'auth-permissions', // 本地存储key（随便写）
    }
  )
);

export default useAuthStore;