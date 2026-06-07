import type { Dayjs } from 'dayjs';
import {
  ORDER_STATUS_MAP,
  ORDER_STATUS_VALUE,
  REFUND_STATUS_MAP,
  REFUND_STATUS_VALUE,
} from './constants';

export function buildTimeRange(times?: [Dayjs, Dayjs] | null) {
  if (!times?.[0] || !times?.[1]) return {};
  return {
    startTime: times[0].startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endTime: times[1].endOf('day').format('YYYY-MM-DD HH:mm:ss'),
  };
}

export function formatAmount(amount: number) {
  return `¥${Number(amount).toFixed(2)}`;
}

/**
 * 统一为后端状态码字符串 '0'~'6'
 * 兼容 orderStatus 数字、旧英文码、statusName 中文
 */
export function normalizeOrderStatus(raw: unknown, statusName?: string): string {
  const code = raw != null && raw !== '' ? String(raw).trim() : '';
  const name = statusName?.trim() || '';

  const map: Record<string, string> = {
    '0': '0',
    '1': '1',
    '2': '2',
    '3': '3',
    '4': '4',
    '5': '5',
    '6': '6',
    PENDING_PAY: '0',
    PENDING_SHIP: '1',
    PAID: '1',
    SHIPPED: '2',
    RECEIVED: '3',
    COMPLETED: '3',
    REFUNDING: '4',
    REFUND_COMPLETED: '5',
    CANCELLED: '6',
    待支付: '0',
    待发货: '1',
    已支付: '1',
    已发货: '2',
    已收货: '3',
    已完成: '3',
    退款中: '4',
    退款完成: '5',
    已取消: '6',
  };

  if (map[code] !== undefined) return map[code];
  if (map[name] !== undefined) return map[name];
  return code;
}

/** 状态文案优先 statusName，颜色按数字状态码 */
export function getOrderStatusDisplay(orderStatus: string, statusName?: string) {
  const meta = ORDER_STATUS_MAP[orderStatus] || { text: orderStatus || '-', color: 'default' as const };
  return { text: statusName?.trim() || meta.text, color: meta.color };
}

/** 待支付：可确认支付 */
export function canOrderPay(orderStatus: string) {
  return orderStatus === String(ORDER_STATUS_VALUE.PENDING_PAY);
}

/** 仅待支付：可取消 */
export function canOrderCancel(orderStatus: string) {
  return orderStatus === String(ORDER_STATUS_VALUE.PENDING_PAY);
}

/** 待发货：可发货 */
export function canOrderDelivery(orderStatus: string) {
  return orderStatus === String(ORDER_STATUS_VALUE.PENDING_SHIP);
}

/** 已发货：可确认收货 */
export function canOrderReceive(orderStatus: string) {
  return orderStatus === String(ORDER_STATUS_VALUE.SHIPPED);
}

/**
 * 统一为退款状态码字符串 '0'~'2'（或保留 PENDING 等英文码）
 * 兼容 refundStatus 数字、英文码、statusName 中文
 */
export function normalizeRefundStatus(raw: unknown, statusName?: string): string {
  const code = raw != null && raw !== '' ? String(raw).trim() : '';
  const name = statusName?.trim() || '';

  const map: Record<string, string> = {
    '0': '0',
    '1': '1',
    '2': '2',
    PENDING: '0',
    APPROVED: '1',
    REJECTED: '2',
    待审核: '0',
    审核通过: '1',
    已通过: '1',
    已拒绝: '2',
  };

  if (map[code] !== undefined) return map[code];
  if (map[name] !== undefined) return map[name];
  return code;
}

/** 退款状态文案优先 statusName，颜色按 refundStatus 状态码 */
export function getRefundStatusDisplay(refundStatus: string, statusName?: string) {
  const meta = REFUND_STATUS_MAP[refundStatus] || { text: refundStatus || '-', color: 'default' as const };
  return { text: statusName?.trim() || meta.text, color: meta.color };
}

/** 待审核：可通过 / 拒绝 */
export function canRefundAudit(refundStatus: string) {
  return refundStatus === String(REFUND_STATUS_VALUE.PENDING);
}

/** 待发货、已发货、已收货：可发起退款 */
export function canOrderRefund(orderStatus: string) {
  return (
    orderStatus === String(ORDER_STATUS_VALUE.PENDING_SHIP) ||
    orderStatus === String(ORDER_STATUS_VALUE.SHIPPED) ||
    orderStatus === String(ORDER_STATUS_VALUE.RECEIVED)
  );
}
