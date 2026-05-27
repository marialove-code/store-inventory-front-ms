import type { Dayjs } from 'dayjs';

export function buildTimeRange(times?: [Dayjs, Dayjs] | null) {
  if (!times?.[0] || !times?.[1]) return {};
  return {
    startTime: times[0].startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endTime: times[1].endOf('day').format('YYYY-MM-DD HH:mm:ss'),
  };
}

/** 可用库存低于预警阈值 */
export function isLowStock(availableStock: number, warnThreshold: number) {
  return Number(availableStock) < Number(warnThreshold);
}

export function calcShortageQty(availableStock: number, warnThreshold: number) {
  const gap = Number(warnThreshold) - Number(availableStock);
  return gap > 0 ? gap : 0;
}
