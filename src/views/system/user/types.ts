/** 用户实体 */
export interface User {
  id: string;
  userName: string;
  nickName: string;
  sex: number;
  age?: number;
  phone: string;
  status: number;
  createTime: string;
}

/** 角色实体（分配角色弹窗） */
export interface Role {
  id: string;
  roleName: string;
  roleCode: string;
  status: number;
}
