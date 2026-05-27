import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PERSIST_KEYS } from '../persist/keys';

export interface CurrentUser {
  id: string;
  userName: string;
  nickName: string;
  avatar?: string;
  roles: string[];
  permissions: string[];
}

interface AuthStoreState {
  permissions: string[];
  currentUser: CurrentUser | null;
  setPermissions: (list: string[]) => void;
  clearPermissions: () => void;
  setCurrentUser: (user: CurrentUser | null) => void;
  clearCurrentUser: () => void;
}

export const useAuthStore = create<AuthStoreState>()(
  persist(
    (set) => ({
      permissions: [],
      currentUser: null,
      setPermissions: (list) => set({ permissions: list }),
      clearPermissions: () => set({ permissions: [] }),
      setCurrentUser: (user) => set({ currentUser: user }),
      clearCurrentUser: () => set({ currentUser: null }),
    }),
    { name: PERSIST_KEYS.AUTH }
  )
);

export default useAuthStore;
