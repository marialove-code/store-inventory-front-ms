/** 记账员 - 商品（货品台账） */
export interface KeeperProduct {
  id: string;
  productName: string;
  /** 商品编码 */
  productCode: string;
  /** 规格型号 */
  spec: string;
  costPrice: number;
  salePrice: number;
  stock: number;
  /** 库存警戒值，低于此值进入预警 */
  stockWarn: number;
  factory?: string;
  factoryContact?: string;
  remark?: string;
  /** 创建时间 */
  createTime?: string;
}

/** 记账员 - 销售流水 */
export interface KeeperSaleRecord {
  id: string;
  productId: string;
  productName: string;
  salePrice: number;
  quantity: number;
  totalAmount: number;
  saleTime: string;
}

export interface KeeperTodayStats {
  revenue: number;
  orderCount: number;
  totalQty: number;
}

export interface KeeperHotItem {
  rank: number;
  productName: string;
  salesQty: number;
}
