/** 浏览器标签页 / 站点默认标题 */
export const APP_TITLE = '智联数贸平台';

/** 后台路由页签文案（仅用于 document.title，与 App.tsx 路由 title 文案一致） */
export const ROUTE_DOCUMENT_TITLES: Record<string, string> = {
  index: '工作台',
  'system/user': '用户管理',
  'system/role': '角色管理',
  'system/permission': '权限管理',
  'system/menu': '菜单管理',
  'system/online': '在线用户',
  'system/loginlog': '登录日志',
  'system/operlog': '操作日志',
  'goods/list': '商品列表',
  'goods/category': '商品分类',
  'goods/brand': '商品品牌',
  'stock/list': '库存列表',
  'stock/in': '入库管理',
  'stock/out': '出库管理',
  'stock/warn': '库存预警',
  'stock/flow': '库存流水',
  'order/list': '订单列表',
  'order/deliver': '发货管理',
  'order/refund': '退款管理',
  'monitor/redis': 'Redis监控',
  'monitor/server': '服务监控',
  'monitor/api': '接口监控',
  profile: '个人中心',
  'profile/info': '我的信息',
  'profile/pwd': '修改密码',
};

export function resolveDocumentTitle(pathname: string): string {
  const path = pathname.replace(/^\//, '').replace(/\/$/, '');
  const page = ROUTE_DOCUMENT_TITLES[path];
  return page ? `${page} · ${APP_TITLE}` : APP_TITLE;
}
