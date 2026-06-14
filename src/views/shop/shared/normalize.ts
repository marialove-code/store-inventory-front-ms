import type { PageResult } from '@/api/types/global';
import type { ShopProduct, ShopSaleRecord } from '@/api/types/shop';
import { DEFAULT_STOCK_WARN } from './utils';
import type { KeeperProduct, KeeperSaleRecord } from './types';

export interface ParsedShopPage<T> {
  records: T[];
  current: number;
  pageSize: number;
  total: number;
}

/** 解析分页对象（兼容 current/size/total 为字符串，以及 data 为纯数组） */
export function parseShopPageData<T>(data: unknown): ParsedShopPage<T> {
  if (Array.isArray(data)) {
    return { records: data as T[], current: 1, pageSize: data.length || 10, total: data.length };
  }
  if (data && typeof data === 'object') {
    const page = data as PageResult<T>;
    const records = Array.isArray(page.records) ? page.records : [];
    return {
      records,
      current: Number(page.current) || 1,
      pageSize: Number(page.size) || 10,
      total: Number(page.total) || 0,
    };
  }
  return { records: [], current: 1, pageSize: 10, total: 0 };
}

/** 解析商品/下拉数据（兼容数组或分页对象） */
export function parseShopProductList(data: unknown): ShopProduct[] {
  return parseShopPageData<ShopProduct>(data).records;
}

/** 门店商品列表行 → 页面模型 */
export function normalizeShopProduct(row: ShopProduct): KeeperProduct {
  return {
    id: String(row.id),
    productName: row.productName,
    productCode: '',
    spec: '—',
    costPrice: row.costPrice ?? 0,
    salePrice: row.salePrice,
    stock: row.stock,
    stockWarn: DEFAULT_STOCK_WARN,
    factory: row.factory,
    factoryContact: row.factoryContact,
    remark: row.remark,
    createTime: row.createTime,
  };
}

/** 销售流水行 → 页面模型 */
export function normalizeShopSaleRecord(row: ShopSaleRecord): KeeperSaleRecord {
  return {
    id: String(row.id),
    productId: '',
    productName: row.productName,
    salePrice: row.salePrice,
    quantity: row.quantity,
    totalAmount: row.totalAmount,
    saleTime: row.saleTime,
  };
}
