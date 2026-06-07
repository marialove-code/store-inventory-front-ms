/**
 * 后端订单状态枚举
 * 0-待支付 1-待发货 2-已发货 3-已收货 4-退款中 5-退款完成 6-已取消
 */
export const ORDER_STATUS_VALUE = {
  PENDING_PAY: 0,
  PENDING_SHIP: 1,
  SHIPPED: 2,
  RECEIVED: 3,
  REFUNDING: 4,
  REFUND_COMPLETED: 5,
  CANCELLED: 6,
} as const;

/** @deprecated 请使用 ORDER_STATUS_VALUE 数字；保留别名便于 Mock 等兼容 */
export const ORDER_STATUS = {
  PENDING_PAY: String(ORDER_STATUS_VALUE.PENDING_PAY),
  PENDING_SHIP: String(ORDER_STATUS_VALUE.PENDING_SHIP),
  /** @deprecated 请使用 PENDING_SHIP */
  PAID: String(ORDER_STATUS_VALUE.PENDING_SHIP),
  SHIPPED: String(ORDER_STATUS_VALUE.SHIPPED),
  RECEIVED: String(ORDER_STATUS_VALUE.RECEIVED),
  /** @deprecated 请使用 RECEIVED */
  COMPLETED: String(ORDER_STATUS_VALUE.RECEIVED),
  REFUNDING: String(ORDER_STATUS_VALUE.REFUNDING),
  REFUND_COMPLETED: String(ORDER_STATUS_VALUE.REFUND_COMPLETED),
  CANCELLED: String(ORDER_STATUS_VALUE.CANCELLED),
} as const;

/** 筛选下拉：value 与后端 orderStatus 一致 */
export const ORDER_STATUS_OPTIONS = [
  { label: '待支付', value: ORDER_STATUS_VALUE.PENDING_PAY },
  { label: '待发货', value: ORDER_STATUS_VALUE.PENDING_SHIP },
  { label: '已发货', value: ORDER_STATUS_VALUE.SHIPPED },
  { label: '已收货', value: ORDER_STATUS_VALUE.RECEIVED },
  { label: '退款中', value: ORDER_STATUS_VALUE.REFUNDING },
  { label: '退款完成', value: ORDER_STATUS_VALUE.REFUND_COMPLETED },
  { label: '已取消', value: ORDER_STATUS_VALUE.CANCELLED },
];

export const ORDER_STATUS_MAP: Record<string, { text: string; color: string }> = {
  '0': { text: '待支付', color: 'default' },
  '1': { text: '待发货', color: 'processing' },
  '2': { text: '已发货', color: 'success' },
  '3': { text: '已收货', color: 'success' },
  '4': { text: '退款中', color: 'warning' },
  '5': { text: '退款完成', color: 'default' },
  '6': { text: '已取消', color: 'error' },
  PENDING_PAY: { text: '待支付', color: 'default' },
  PENDING_SHIP: { text: '待发货', color: 'processing' },
  PAID: { text: '待发货', color: 'processing' },
  SHIPPED: { text: '已发货', color: 'success' },
  RECEIVED: { text: '已收货', color: 'success' },
  COMPLETED: { text: '已收货', color: 'success' },
  REFUNDING: { text: '退款中', color: 'warning' },
  REFUND_COMPLETED: { text: '退款完成', color: 'default' },
  CANCELLED: { text: '已取消', color: 'error' },
};

/**
 * 退款状态（与后端一致）
 * 0-待审核 1-审核通过 2-已拒绝
 */
export const REFUND_STATUS_VALUE = {
  PENDING: 0,
  APPROVED: 1,
  REJECTED: 2,
} as const;

/** @deprecated 兼容 Mock；列表归一化后以数字字符串 '0'~'2' 或英文码存储 */
export const REFUND_STATUS = {
  PENDING: String(REFUND_STATUS_VALUE.PENDING),
  APPROVED: String(REFUND_STATUS_VALUE.APPROVED),
  REJECTED: String(REFUND_STATUS_VALUE.REJECTED),
} as const;

/** 筛选下拉：value 与后端 refundStatus 一致 */
export const REFUND_STATUS_OPTIONS = [
  { label: '待审核', value: REFUND_STATUS_VALUE.PENDING },
  { label: '审核通过', value: REFUND_STATUS_VALUE.APPROVED },
  { label: '已拒绝', value: REFUND_STATUS_VALUE.REJECTED },
];

export const REFUND_STATUS_MAP: Record<string, { text: string; color: string }> = {
  '0': { text: '待审核', color: 'warning' },
  '1': { text: '审核通过', color: 'success' },
  '2': { text: '已拒绝', color: 'error' },
  PENDING: { text: '待审核', color: 'warning' },
  APPROVED: { text: '审核通过', color: 'success' },
  REJECTED: { text: '已拒绝', color: 'error' },
};
