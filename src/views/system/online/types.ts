export interface OnlineUser {
  tokenKey: string;
  userId: string;
  userName: string;
  nickName: string;
  ipaddr: string;
  browser: string;
  os: string;
  loginTime: string;
  expireTime: string;
}

export interface RedisMonitorVO {
  connectStatus: string;
  onlineUserCount: number;
  usedMemory: string;
  totalKey: number;
}

export interface RedisKeyVO {
  key: string;
}
