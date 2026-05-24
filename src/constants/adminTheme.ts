import type { CSSProperties } from 'react';
import type { ThemeConfig } from 'antd';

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

/** 看板等页面的卡片样式（仅视觉） */
export const SAAS_CARD_STYLE: CSSProperties = {
  borderRadius: 20,
  border: '1px solid rgba(255, 255, 255, 0.72)',
  boxShadow: '0 8px 30px rgba(15, 23, 42, 0.04)',
  background: 'rgba(255, 255, 255, 0.85)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
};

const fontFamily = "'PingFang SC', 'Microsoft YaHei', 'Inter', sans-serif";
const motionEase = 'cubic-bezier(0.4, 0, 0.2, 1)';

/** Ant Design 全局主题 */
export const adminAntdTheme: ThemeConfig = {
  token: {
    colorPrimary: ADMIN_PRIMARY,
    colorInfo: ADMIN_PRIMARY,
    colorSuccess: '#12B76A',
    colorWarning: '#F59E0B',
    colorError: '#F04438',
    colorText: ADMIN_TEXT_TITLE,
    colorTextSecondary: ADMIN_TEXT_MUTED,
    colorTextHeading: ADMIN_TEXT_TITLE,
    colorBorder: 'rgba(15, 23, 42, 0.06)',
    colorBorderSecondary: '#EEF2F6',
    colorBgLayout: ADMIN_PAGE_BG,
    colorBgContainer: 'rgba(255, 255, 255, 0.85)',
    colorBgElevated: 'rgba(255, 255, 255, 0.92)',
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
      fontWeight: 500,
      controlHeight: 40,
      borderRadius: 12,
      primaryColor: '#FFFFFF',
      defaultBg: '#FFFFFF',
      defaultBorderColor: '#E5E7EB',
      defaultColor: ADMIN_TEXT_BODY,
      textHoverBg: 'rgba(30, 94, 255, 0.08)',
    },
    Layout: {
      bodyBg: ADMIN_PAGE_BG,
      headerBg: 'rgba(255, 255, 255, 0.82)',
      siderBg: ADMIN_SIDEBAR_BG,
    },
    Menu: {
      itemBg: 'transparent',
      subMenuItemBg: 'transparent',
      itemColor: ADMIN_TEXT_BODY,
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
      activeBarWidth: 3,
      activeBarBorderWidth: 0,
    },
    Card: {
      borderRadiusLG: 20,
      paddingLG: 24,
      headerFontSize: 15,
      colorBgContainer: 'rgba(255, 255, 255, 0.85)',
      boxShadowTertiary: '0 8px 30px rgba(15, 23, 42, 0.04)',
    },
    Table: {
      headerBg: '#FAFBFC',
      headerColor: ADMIN_TEXT_BODY,
      rowHoverBg: 'rgba(30, 94, 255, 0.04)',
      borderColor: '#F3F4F6',
      cellPaddingBlock: 14,
      cellPaddingInline: 16,
      headerBorderRadius: 12,
    },
    Modal: {
      borderRadiusLG: 24,
      paddingContentHorizontalLG: 28,
      titleFontSize: 17,
      contentBg: 'rgba(255, 255, 255, 0.96)',
      headerBg: 'transparent',
      footerBg: 'transparent',
      boxShadow: '0 16px 48px rgba(15, 23, 42, 0.12)',
    },
    Drawer: {
      colorBgElevated: 'rgba(255, 255, 255, 0.88)',
    },
    Input: {
      activeBorderColor: ADMIN_PRIMARY_MID,
      hoverBorderColor: '#D1D5DB',
      activeShadow: '0 0 0 3px rgba(30, 94, 255, 0.1)',
      paddingBlock: 8,
      paddingInline: 14,
    },
    Form: {
      labelColor: ADMIN_TEXT_BODY,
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
      colorBgElevated: 'rgba(255, 255, 255, 0.95)',
    },
    Pagination: {
      itemActiveBg: 'rgba(30, 94, 255, 0.08)',
      borderRadius: 10,
    },
  },
  cssVar: { key: 'saas' },
};
