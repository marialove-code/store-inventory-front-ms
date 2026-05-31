import { normalizeOrder } from '../list/utils';
import type { DeliveryOrderItem } from './types';

/** 与订单列表共用归一化，兼容后端 camelCase / snake_case */
export function normalizeDeliveryOrder(row: Record<string, unknown>): DeliveryOrderItem {
  return normalizeOrder(row);
}
