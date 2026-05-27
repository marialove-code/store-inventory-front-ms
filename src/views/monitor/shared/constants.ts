/** 接口监控状态筛选项 */
export const API_STATUS_OPTIONS = [
  { label: '正常', value: 'NORMAL' },
  { label: '缓慢', value: 'SLOW' },
  { label: '异常', value: 'ERROR' },
];

export const API_STATUS_MAP: Record<string, { text: string; color: string }> = {
  NORMAL: { text: '正常', color: 'success' },
  SLOW: { text: '缓慢', color: 'warning' },
  ERROR: { text: '异常', color: 'error' },
};
