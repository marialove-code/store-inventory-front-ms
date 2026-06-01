import type { ThemeMode } from '@/store/useThemeStore';

/** 看板 ECharts 随深浅色主题切换的配色 */
export function getDashboardChartTheme(mode: ThemeMode) {
  const isDark = mode === 'dark';
  return {
    axisLine: isDark ? '#3d4654' : '#e5e7eb',
    axisLabel: isDark ? '#9ca3af' : '#6b7280',
    splitLine: isDark ? 'rgba(255, 255, 255, 0.08)' : '#f0f2f5',
    text: isDark ? '#d1d5db' : '#374151',
    muted: isDark ? '#9ca3af' : '#6b7280',
    tooltipBg: isDark ? 'rgba(30, 36, 46, 0.96)' : 'rgba(255, 255, 255, 0.98)',
    tooltipBorder: isDark ? '#2d3748' : '#e5e7eb',
    pieBorder: isDark ? '#1e2430' : '#ffffff',
    itemBorder: isDark ? '#2d3748' : '#ffffff',
  };
}
