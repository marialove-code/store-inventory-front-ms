/** 商品品牌实体 */
export interface ProductBrand {
  id: string;
  brandName: string;
  brandCode?: string;
  logo?: string;
  sort: number;
  status: number;
  remark?: string;
  createTime: string;
}

export const LOGO_ACCEPT = '.png,.jpg,.jpeg,.webp';
export const LOGO_MAX_SIZE = 2 * 1024 * 1024;
