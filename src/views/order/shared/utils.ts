import type { Dayjs } from 'dayjs';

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
