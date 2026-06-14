import { http } from '../request';
import type { PageResult } from '../types/global';
import type {
  ShopProduct,
  ShopProductCreateDto,
  ShopProductListParams,
  ShopProductOption,
  ShopProductUpdateDto,
  ShopProductStats,
  ShopRecordListParams,
  ShopDashboardOverviewParams,
  ShopDashboardOverviewVo,
  ShopSaleCreateDto,
  ShopSaleRecord,
  ShopSaleStats,
} from '../types/shop';

/** 门店商品 */
export const shopProductApi = {
  getList: (params?: ShopProductListParams) =>
    http.get<PageResult<ShopProduct>>('/shop/product/list', { params }),
  getOptions: () => http.get<ShopProductOption[]>('/shop/product/options'),
  create: (data: ShopProductCreateDto) => http.post<void>('/shop/product', data),
  update: (id: string, data: ShopProductUpdateDto) =>
    http.put<void>(`/shop/product/${id}`, data),
  remove: (id: string) => http.delete<void>(`/shop/product/${id}`),
  getStats: () => http.get<ShopProductStats>('/shop/product/stats'),
};

/** 销售开单 */
export const shopSaleApi = {
  create: (data: ShopSaleCreateDto) => http.post<void>('/shop/sale', data),
  getStats: () => http.get<ShopSaleStats>('/shop/sale/stats'),
};

/** 销售记录 */
export const shopRecordApi = {
  getList: (params?: ShopRecordListParams) =>
    http.get<PageResult<ShopSaleRecord>>('/shop/record/list', { params }),
  remove: (id: string) => http.delete<void>(`/shop/record/${id}`),
};

/** 门店看板 */
export const shopDashboardApi = {
  getOverview: (params?: ShopDashboardOverviewParams) =>
    http.get<ShopDashboardOverviewVo>('/shop/dashboard/overview', { params }),
};
