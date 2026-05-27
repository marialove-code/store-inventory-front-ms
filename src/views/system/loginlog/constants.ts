import type { LoginTimePreset } from './types';

/** 登录状态选项 */
export const LOGIN_STATUS_OPTIONS = [
  { label: '成功', value: 'SUCCESS' as const },
  { label: '失败', value: 'FAIL' as const },
];

/** 登录时间快捷选项 */
export const LOGIN_TIME_PRESET_OPTIONS: { label: string; value: LoginTimePreset }[] = [
  { label: '近7天', value: '7d' },
  { label: '近30天', value: '30d' },
  { label: '自定义', value: 'custom' },
];
