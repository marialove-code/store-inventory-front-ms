import type {
  LoginLogItem,
  OperLogItem,
  ProfileBasicInfo,
  ProfilePermissionInfo,
  ProfileSecurityInfo,
  ProfileWorkbenchStats,
} from './types';

export const mockBasicInfo: ProfileBasicInfo = {
  avatar: '',
  username: '系统管理员',
  account: 'admin',
  phone: '13812345678',
  email: 'admin@store-inventory.com',
  roleName: '超级管理员',
  accountStatus: 'NORMAL',
  createTime: '2024-06-15 10:30:00',
  lastLoginTime: '2026-05-25 09:12:35',
  sex: '男',
  age: '30',
};

export const mockSecurityInfo: ProfileSecurityInfo = {
  tokenStatus: '有效',
  jwtExpireTime: '2 小时 15 分',
  onlineDeviceCount: 2,
  recentLoginIp: '192.168.1.105',
  loginAddress: '广东省深圳市',
};

export const mockWorkbenchStats: ProfileWorkbenchStats = {
  todayLoginCount: 3,
  onlineUserCount: 12,
  permissionTotal: 86,
  systemRunTime: '15 天 6 小时',
};

export const mockPermissionInfo: ProfilePermissionInfo = {
  roleNames: ['超级管理员', '库存管理员'],
  menuTree: [
    {
      key: 'dashboard',
      title: '工作台',
      children: [{ key: 'dashboard:index', title: '数据看板' }],
    },
    {
      key: 'goods',
      title: '商品管理',
      children: [
        { key: 'goods:category', title: '商品分类' },
        { key: 'goods:brand', title: '商品品牌' },
        { key: 'goods:product', title: '商品列表' },
      ],
    },
    {
      key: 'stock',
      title: '库存管理',
      children: [
        { key: 'stock:list', title: '库存列表' },
        { key: 'stock:in', title: '入库管理' },
        { key: 'stock:out', title: '出库管理' },
      ],
    },
    {
      key: 'order',
      title: '订单管理',
      children: [
        { key: 'order:info', title: '订单列表' },
        { key: 'order:delivery', title: '发货管理' },
      ],
    },
    {
      key: 'system',
      title: '系统管理',
      children: [
        { key: 'system:user', title: '用户管理' },
        { key: 'system:role', title: '角色管理' },
        { key: 'system:menu', title: '菜单管理' },
      ],
    },
  ],
};

export const mockLoginLogs: LoginLogItem[] = [
  {
    id: '1',
    loginTime: '2026-05-25 09:12:35',
    loginIp: '192.168.1.105',
    deviceInfo: 'Windows 11 · Chrome 124',
    loginAddress: '广东省深圳市',
    loginStatus: 'SUCCESS',
  },
  {
    id: '2',
    loginTime: '2026-05-25 08:01:20',
    loginIp: '192.168.1.105',
    deviceInfo: 'Windows 11 · Chrome 124',
    loginAddress: '广东省深圳市',
    loginStatus: 'SUCCESS',
  },
  {
    id: '3',
    loginTime: '2026-05-24 22:45:10',
    loginIp: '47.96.120.88',
    deviceInfo: 'Android 14 · 微信内置浏览器',
    loginAddress: '北京市',
    loginStatus: 'FAIL',
  },
  {
    id: '4',
    loginTime: '2026-05-24 18:30:00',
    loginIp: '192.168.1.88',
    deviceInfo: 'macOS 14 · Safari 17',
    loginAddress: '广东省广州市',
    loginStatus: 'SUCCESS',
  },
  {
    id: '5',
    loginTime: '2026-05-23 09:00:15',
    loginIp: '10.0.0.12',
    deviceInfo: 'Windows 10 · Edge 122',
    loginAddress: '上海市',
    loginStatus: 'SUCCESS',
  },
];

export const mockOperLogs: OperLogItem[] = [
  {
    id: '1',
    operateTime: '2026-05-25 09:15:02',
    module: '商品管理',
    requestUrl: '/api/goods/product/list',
    requestMethod: 'GET',
    operateType: '查询',
    operateResult: 'SUCCESS',
    requestParams: '{"pageNum":1,"pageSize":10}',
    responseMsg: '查询成功',
  },
  {
    id: '2',
    operateTime: '2026-05-25 09:10:18',
    module: '库存管理',
    requestUrl: '/api/inventory/stockin',
    requestMethod: 'POST',
    operateType: '新增',
    operateResult: 'SUCCESS',
    requestParams: '{"goodsName":"机油滤芯","receiptQty":100}',
    responseMsg: '入库成功',
  },
  {
    id: '3',
    operateTime: '2026-05-24 16:42:33',
    module: '订单管理',
    requestUrl: '/api/order/info/1/pay',
    requestMethod: 'PUT',
    operateType: '修改',
    operateResult: 'FAIL',
    requestParams: '{}',
    responseMsg: '订单状态不允许支付',
  },
  {
    id: '4',
    operateTime: '2026-05-24 14:20:00',
    module: '系统管理',
    requestUrl: '/api/system/user/list',
    requestMethod: 'GET',
    operateType: '查询',
    operateResult: 'SUCCESS',
    requestParams: '{"keyword":""}',
    responseMsg: '查询成功',
  },
  {
    id: '5',
    operateTime: '2026-05-23 11:05:44',
    module: '商品管理',
    requestUrl: '/api/goods/product/export',
    requestMethod: 'POST',
    operateType: '导出',
    operateResult: 'SUCCESS',
    requestParams: '{}',
    responseMsg: '导出成功',
  },
];

export const MODULE_OPTIONS = [
  { label: '商品管理', value: '商品管理' },
  { label: '库存管理', value: '库存管理' },
  { label: '订单管理', value: '订单管理' },
  { label: '系统管理', value: '系统管理' },
];

export const OPERATE_TYPE_OPTIONS = [
  { label: '查询', value: '查询' },
  { label: '新增', value: '新增' },
  { label: '修改', value: '修改' },
  { label: '删除', value: '删除' },
  { label: '导出', value: '导出' },
];
