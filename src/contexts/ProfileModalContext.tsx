import { createContext, useContext } from 'react';

/** 打开布局层「个人信息」弹窗（与右上角菜单一致） */
export type OpenProfileModalFn = () => void | Promise<void>;

export const ProfileModalContext = createContext<OpenProfileModalFn | null>(null);

export function useOpenProfileModal(): OpenProfileModalFn {
  const open = useContext(ProfileModalContext);
  return open ?? (() => {});
}
