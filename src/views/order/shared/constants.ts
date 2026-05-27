/** 订单状态 */
export const ORDER_STATUS = {
  PENDING_PAY: 'PENDING_PAY',
  PAID: 'PAID',
  SHIPPED: 'SHIPPED',
  CANCELLED: 'CANCELLED',
} as const;

export const ORDER_STATUS_OPTIONS = [
  { label: '待支付', value: ORDER_STATUS.PENDING_PAY },
  { label: '已支付', value: ORDER_STATUS.PAID },
  { label: '已发货', value: ORDER_STATUS.SHIPPED },
  { label: '已取消', value: ORDER_STATUS.CANCELLED },
];

export const ORDER_STATUS_MAP: Record<string, { text: string; color: string }> = {
  PENDING_PAY: { text: '待支付', color: 'default' },
  PAID: { text: '已支付', color: 'processing' },
  SHIPPED: { text: '已发货', color: 'success' },
  CANCELLED: { text: '已取消', color: 'error' },
};

/** 退款状态 */
export const REFUND_STATUS = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export const REFUND_STATUS_OPTIONS = [
  { label: '待审核', value: REFUND_STATUS.PENDING },
  { label: '已通过', value: REFUND_STATUS.APPROVED },
  { label: '已拒绝', value: REFUND_STATUS.REJECTED },
];

export const REFUND_STATUS_MAP: Record<string, { text: string; color: string }> = {
  PENDING: { text: '待审核', color: 'warning' },
  APPROVED: { text: '已通过', color: 'success' },
  REJECTED: { text: '已拒绝', color: 'error' },
};
