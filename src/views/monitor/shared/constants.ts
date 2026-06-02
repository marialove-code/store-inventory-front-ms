/** 与首页看板一致的卡片样式（16px 圆角 + 轻阴影） */
export { DASHBOARD_CARD_STYLE as MONITOR_CARD_STYLE } from '@/views/dashboard/constants';

/** 指标卡 body 内边距，与首页统计卡一致 */
export const MONITOR_STAT_CARD_BODY = { padding: '16px 18px', height: '100%' } as const;

/** 监控页顶栏说明文案 */
export const MONITOR_PAGE_DESCRIPTIONS = {
  redis: '实时查看 Redis 连接状态、内存占用、命中率及键值数据',
  server: '实时查看服务器 CPU、内存、JVM 与系统运行指标',
} as const;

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

/** 接口状态语义色：正常绿 / 缓慢橙 / 异常红（Tag 与文案统一） */
export const API_STATUS_COLORS = {
  NORMAL: '#52c41a',
  SLOW: '#fa8c16',
  ERROR: '#ff4d4f',
} as const;

/** 平均耗时分级色 */
export const API_AVG_TIME_COLORS = {
  fast: '#52c41a',
  normal: '#1677ff',
  slow: '#fa8c16',
  critical: '#ff4d4f',
} as const;
