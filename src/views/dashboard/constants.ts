/** 看板统一蓝色系 */
export const CHART_BLUE = '#1E5EFF';
export const CHART_BLUE_PALETTE = ['#1E5EFF', '#3B82FF', '#5EA8FF', '#8EBFFF', '#B7D9FF', '#DCE6FF'];

/** 待办单据类型与标签色 */
export const TODO_TYPE_MAP: Record<string, { label: string; color: string }> = {
  purchase: { label: '采购单', color: 'blue' },
  outbound: { label: '出库单', color: 'green' },
  return: { label: '退货单', color: 'orange' },
  audit: { label: '待审核', color: 'red' },
  inventory: { label: '盘点任务', color: 'purple' },
};
