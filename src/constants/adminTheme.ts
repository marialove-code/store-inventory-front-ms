import type { CSSProperties } from 'react';
import { theme as antdTheme } from 'antd';
import type { ThemeConfig } from 'antd';
import type { ThemeMode } from '@/store/useThemeStore';

/** 企业 SaaS 主色 */
export const ADMIN_PRIMARY = '#1E5EFF';
export const ADMIN_PRIMARY_MID = '#3B82FF';
export const ADMIN_PRIMARY_LIGHT = '#5EA8FF';
export const ADMIN_PRIMARY_ACTIVE = '#1A52E6';
export const ADMIN_PAGE_BG = '#F7F9FC';
export const ADMIN_SIDEBAR_BG = '#F5F8FF';

export const ADMIN_TEXT_TITLE = '#111827';
export const ADMIN_TEXT_BODY = '#374151';
export const ADMIN_TEXT_MUTED = '#6B7280';

/** 看板等页面的卡片样式（浅色默认值，深色请用 CSS 变量见 Dashboard） */
export const SAAS_CARD_STYLE: CSSProperties = {
  borderRadius: 20,
  border: '1px solid var(--saas-card-border, rgba(255, 255, 255, 0.72))',
  boxShadow: 'var(--saas-shadow-card)',
  background: 'var(--saas-surface-card)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
};

const fontFamily = "'PingFang SC', 'Microsoft YaHei', 'Inter', sans-serif";
const motionEase = 'cubic-bezier(0.4, 0, 0.2, 1)';

/** 按模式生成 Ant Design 主题（仅视觉层，不影响业务逻辑） */
export function createAdminAntdTheme(mode: ThemeMode = 'light'): ThemeConfig {
  const isDark = mode === 'dark';

  return {
  algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
  token: {
    colorPrimary: ADMIN_PRIMARY,
    colorInfo: ADMIN_PRIMARY,
    colorSuccess: '#12B76A',
    colorWarning: '#F59E0B',
    colorError: '#f56c6c',
    colorErrorHover: '#f78989',
    colorErrorActive: '#e85555',
    colorText: isDark ? '#F3F4F6' : ADMIN_TEXT_TITLE,
    colorTextSecondary: isDark ? '#9CA3AF' : ADMIN_TEXT_MUTED,
    colorTextHeading: isDark ? '#F9FAFB' : ADMIN_TEXT_TITLE,
    colorBorder: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.06)',
    colorBorderSecondary: isDark ? '#2D3748' : '#EEF2F6',
    colorBgLayout: isDark ? '#0F1419' : ADMIN_PAGE_BG,
    colorBgContainer: isDark ? 'rgba(30, 36, 46, 0.92)' : 'rgba(255, 255, 255, 0.85)',
    colorBgElevated: isDark ? 'rgba(30, 36, 46, 0.96)' : 'rgba(255, 255, 255, 0.92)',
    colorBgMask: 'transparent',
    borderRadius: 12,
    borderRadiusLG: 20,
    borderRadiusSM: 10,
    fontFamily,
    fontSize: 14,
    fontSizeHeading1: 24,
    fontSizeHeading2: 20,
    fontSizeHeading3: 17,
    fontSizeHeading4: 15,
    fontSizeHeading5: 14,
    lineHeight: 1.5,
    lineHeightHeading1: 1.35,
    lineHeightHeading2: 1.35,
    lineHeightHeading3: 1.4,
    fontWeightStrong: 600,
    controlHeight: 40,
    controlHeightLG: 44,
    motionDurationMid: '0.25s',
    motionEaseInOut: motionEase,
    lineWidth: 1,
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
    boxShadowSecondary: '0 4px 16px rgba(15, 23, 42, 0.03)',
  },
  components: {
    Button: {
      primaryShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
      defaultShadow: 'none',
      dangerShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
      colorError: '#f56c6c',
      colorErrorHover: '#f78989',
      colorErrorActive: '#e85555',
      dangerColor: '#ffffff',
      fontWeight: 500,
      controlHeight: 40,
      borderRadius: 12,
      primaryColor: '#FFFFFF',
      defaultBg: isDark ? '#1E2430' : '#FFFFFF',
      defaultBorderColor: isDark ? '#374151' : '#E5E7EB',
      defaultColor: isDark ? '#D1D5DB' : ADMIN_TEXT_BODY,
      textHoverBg: 'rgba(30, 94, 255, 0.08)',
    },
    Layout: {
      bodyBg: isDark ? '#0F1419' : ADMIN_PAGE_BG,
      headerBg: isDark ? 'rgba(22, 27, 34, 0.92)' : 'rgba(255, 255, 255, 0.82)',
      siderBg: isDark ? '#151B23' : ADMIN_SIDEBAR_BG,
    },
    Menu: {
      itemBg: 'transparent',
      subMenuItemBg: 'transparent',
      itemColor: isDark ? '#D1D5DB' : ADMIN_TEXT_BODY,
      itemSelectedColor: ADMIN_PRIMARY,
      itemHoverColor: ADMIN_PRIMARY_MID,
      itemSelectedBg: 'rgba(30, 94, 255, 0.08)',
      itemHoverBg: 'rgba(30, 94, 255, 0.08)',
      itemBorderRadius: 12,
      itemMarginInline: 10,
      itemMarginBlock: 4,
      itemHeight: 46,
      iconSize: 16,
      fontSize: 14,
      activeBarWidth: 0,
      activeBarBorderWidth: 0,
    },
    Card: {
      borderRadiusLG: 20,
      paddingLG: 24,
      headerFontSize: 15,
      colorBgContainer: isDark ? 'rgba(30, 36, 46, 0.88)' : 'rgba(255, 255, 255, 0.85)',
      boxShadowTertiary: isDark
        ? '0 8px 30px rgba(0, 0, 0, 0.35)'
        : '0 8px 30px rgba(15, 23, 42, 0.04)',
    },
    Table: {
      headerBg: isDark ? '#1A2030' : '#FAFBFC',
      headerColor: isDark ? '#D1D5DB' : ADMIN_TEXT_BODY,
      rowHoverBg: 'rgba(30, 94, 255, 0.08)',
      borderColor: isDark ? '#2D3748' : '#F3F4F6',
      cellPaddingBlock: 14,
      cellPaddingInline: 16,
      headerBorderRadius: 12,
    },
    Modal: {
      borderRadiusLG: 24,
      paddingContentHorizontalLG: 28,
      titleFontSize: 17,
      contentBg: isDark ? 'rgba(30, 36, 46, 0.98)' : 'rgba(255, 255, 255, 0.96)',
      headerBg: 'transparent',
      footerBg: 'transparent',
      boxShadow: '0 16px 48px rgba(15, 23, 42, 0.12)',
      colorBgMask: 'rgba(0,0,0,0)',
    },
    Drawer: {
      colorBgElevated: isDark ? 'rgba(30, 36, 46, 0.95)' : 'rgba(255, 255, 255, 0.88)',
      colorBgMask: 'rgba(0,0,0,0)',
    },
    Input: {
      activeBorderColor: ADMIN_PRIMARY_MID,
      hoverBorderColor: isDark ? '#4B5563' : '#D1D5DB',
      activeShadow: '0 0 0 3px rgba(30, 94, 255, 0.1)',
      paddingBlock: 8,
      paddingInline: 14,
    },
    Form: {
      labelColor: isDark ? '#D1D5DB' : ADMIN_TEXT_BODY,
      labelFontSize: 13,
      verticalLabelPadding: '0 0 8px',
    },
    Typography: {
      fontFamily,
      titleMarginBottom: 0,
      titleMarginTop: 0,
      fontWeightStrong: 600,
    },
    Statistic: {
      titleFontSize: 13,
      contentFontSize: 26,
    },
    Tag: {
      defaultBg: 'rgba(30, 94, 255, 0.06)',
      defaultColor: ADMIN_PRIMARY,
    },
    Dropdown: {
      borderRadiusLG: 14,
      colorBgElevated: isDark ? 'rgba(30, 36, 46, 0.98)' : 'rgba(255, 255, 255, 0.95)',
    },
    Pagination: {
      itemActiveBg: 'rgba(30, 94, 255, 0.08)',
      borderRadius: 10,
    },
  },
  cssVar: { key: 'saas' },
  };
}

/** 默认浅色主题（兼容旧引用） */
export const adminAntdTheme: ThemeConfig = createAdminAntdTheme('light');
