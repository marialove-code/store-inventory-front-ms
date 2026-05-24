import { createContext, useContext } from 'react';

export type LoginUser = {
  userName: string;
  nickName: string;
  permissions: string[];
};

export const LoginUserContext = createContext<LoginUser | null>(null);

export const useLoginUser = () => useContext(LoginUserContext);
