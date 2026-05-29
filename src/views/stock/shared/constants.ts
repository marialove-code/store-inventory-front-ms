/** 库存状态：1-正常 2-预警 3-缺货 */
export const STOCK_STATUS = {
  NORMAL: 1,
  WARN: 2,
  OUT_OF_STOCK: 3,
} as const;

export const STOCK_STATUS_OPTIONS = [
  { label: '正常', value: STOCK_STATUS.NORMAL },
  { label: '预警', value: STOCK_STATUS.WARN },
  { label: '缺货', value: STOCK_STATUS.OUT_OF_STOCK },
];

export const STOCK_STATUS_MAP: Record<number, { text: string; color: string }> = {
  [STOCK_STATUS.NORMAL]: { text: '正常', color: 'success' },
  [STOCK_STATUS.WARN]: { text: '预警', color: 'warning' },
  [STOCK_STATUS.OUT_OF_STOCK]: { text: '缺货', color: 'error' },
};

export function getStockStatusMeta(status?: number | null) {
  if (status == null) return { text: '-', color: 'default' as const };
  return STOCK_STATUS_MAP[status] || { text: String(status), color: 'default' as const };
}

/** 流水操作类型 */
export const OPERATE_TYPE_OPTIONS = [
  { label: '入库', value: 'RECEIPT' },
  { label: '出库', value: 'OUTBOUND' },
  { label: '锁定', value: 'LOCK' },
  { label: '解锁', value: 'UNLOCK' },
  { label: '调整', value: 'ADJUST' },
];

export const OPERATE_TYPE_MAP: Record<string, string> = {
  RECEIPT: '入库',
  OUTBOUND: '出库',
  LOCK: '锁定',
  UNLOCK: '解锁',
  ADJUST: '调整',
};
