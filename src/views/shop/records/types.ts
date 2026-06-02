import type { ShopRecordTimeFilter } from '@/api';

export type { ShopRecordTimeFilter };

export interface RecordSearchParams {
  timeFilter: ShopRecordTimeFilter;
}

export const initialRecordSearchParams: RecordSearchParams = {
  timeFilter: 'all',
};

export const TIME_FILTER_OPTIONS: { label: string; value: ShopRecordTimeFilter }[] = [
  { label: '全部', value: 'all' },
  { label: '今日', value: 'today' },
  { label: '本周', value: 'week' },
];
