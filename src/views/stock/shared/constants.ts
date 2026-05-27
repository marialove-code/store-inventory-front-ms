/** 库存状态筛选项 */
export const STOCK_STATUS_OPTIONS = [
  { label: '正常', value: 'NORMAL' },
  { label: '预警', value: 'WARN' },
  { label: '缺货', value: 'OUT_OF_STOCK' },
];

export const STOCK_STATUS_MAP: Record<string, { text: string; color: string }> = {
  NORMAL: { text: '正常', color: 'success' },
  WARN: { text: '预警', color: 'warning' },
  OUT_OF_STOCK: { text: '缺货', color: 'error' },
};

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
