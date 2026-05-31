import type { CSSProperties } from 'react';
import { SAAS_CARD_STYLE } from '@/constants';

/** 看板统一蓝色系 */
export const CHART_BLUE = '#1E5EFF';
export const CHART_BLUE_PALETTE = ['#1E5EFF', '#3B82FF', '#5EA8FF', '#8EBFFF', '#B7D9FF', '#DCE6FF'];

/** 首页卡片样式：16px 圆角 + 极轻阴影 */
export const DASHBOARD_CARD_STYLE: CSSProperties = {
  ...SAAS_CARD_STYLE,
  borderRadius: 16,
  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
};

/** 销售趋势周期 */
export type SalesTrendPeriod = '7d' | '30d' | '90d';

export const SALES_TREND_PERIOD_OPTIONS: { label: string; value: SalesTrendPeriod }[] = [
  { label: '近7天', value: '7d' },
  { label: '近30天', value: '30d' },
  { label: '近90天', value: '90d' },
];

/** 待办单据类型与标签色 */
export const TODO_TYPE_MAP: Record<string, { label: string; color: string }> = {
  purchase: { label: '采购单', color: 'blue' },
  outbound: { label: '出库单', color: 'green' },
  return: { label: '退货单', color: 'orange' },
  audit: { label: '待审核', color: 'red' },
  inventory: { label: '盘点任务', color: 'purple' },
};
