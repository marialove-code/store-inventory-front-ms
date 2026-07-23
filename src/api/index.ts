export {
  http,
  httpBlob,
  default as request,
  TokenService,
  getApiErrorCode,
  getApiErrorMessage,
  getApiSuccessMessage,
  isApiErrorHandled,
  notifyApiError,
} from './request';
export type { Result, PageResult, ApiResponse } from './request';

export { authApi } from './modules/auth';
export { userApi } from './modules/user';
export { roleApi } from './modules/role';
export { permissionApi } from './modules/permission';
export { onlineApi } from './modules/online';
export { menuApi } from './modules/menu';
export { loginLogApi } from './modules/loginLog';
export { operLogApi } from './modules/operLog';
export { goodsBrandApi } from './modules/goodsBrand';
export { goodsCategoryApi } from './modules/goodsCategory';
export { goodsProductApi } from './modules/goodsProduct';
export { goodsEsApi } from './modules/goodsEs';
export type { GoodsEsHit } from './modules/goodsEs';
export { stockListApi, stockReceiptApi, stockOutboundApi, stockWarnApi, stockFlowApi } from './modules/stock';
export { orderListApi, orderDeliveryApi, orderRefundApi } from './modules/order';
export { monitorRedisApi, monitorServerApi, monitorApiApi } from './modules/monitor';
export { shopProductApi, shopSaleApi, shopRecordApi, shopDashboardApi } from './modules/shop';
export { dashboardApi } from './modules/dashboard';
export { profileApi } from './modules/profile';
export { aiApi } from './modules/ai';

export * from './types/global';
export * from './types/auth';
export * from './types/user';
export * from './types/role';
export * from './types/permission';
export * from './types/online';
export * from './types/goods';
export * from './types/stock';
export * from './types/order';
export * from './types/monitor';
export * from './types/shop';
export * from './types/loginLog';
export * from './types/operLog';
export * from './types/dashboard';
export * from './types/profile';
export * from './types/ai';
