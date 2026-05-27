export interface LoginParams {
  userName: string;
  password: string;
}

export interface RegisterParams {
  userName: string;
  password: string;
  confirmPassword?: string;
  phone?: string;
}

export interface LoginResult {
  token: string;
  refreshToken?: string;
  permissions?: string[];
  user?: CurrentUserVo;
}

export interface CurrentUserVo {
  id: string;
  userName: string;
  nickName: string;
  avatar?: string;
  roles: string[];
  permissions: string[];
}
