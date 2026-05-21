import React, { createContext, useContext } from 'react';

export interface LoginUser {
  id: string;
  userName: string;
  nickName: string;
  avatar?: string;
  roleIds: number[];
  // 🛠️ 核心修复：将 permIds 改为 permissions，与后端完美对齐
  permissions: string[]; 
}

export const LoginUserContext = createContext<LoginUser | null>(null);

export const useLoginUser = () => useContext(LoginUserContext);