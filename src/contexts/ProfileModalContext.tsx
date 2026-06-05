import { createContext, useContext } from 'react';

/** 个人信息弹窗表单初始值（与布局层 Form 字段对齐） */
export interface ProfileFormInitialValues {
  avatar?: string;
  nickName?: string;
  sex?: number;
  age?: number;
  phone?: string;
  email?: string;
}

/** 打开布局层「个人信息」弹窗，可传入基础信息卡片数据用于回显 */
export type OpenProfileModalFn = (initial?: ProfileFormInitialValues) => void | Promise<void>;

export const ProfileModalContext = createContext<OpenProfileModalFn | null>(null);

export function useOpenProfileModal(): OpenProfileModalFn {
  const open = useContext(ProfileModalContext);
  return open ?? (() => {});
}
