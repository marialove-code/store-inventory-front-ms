/** 首页 / 监控 / 个人主页等看板卡片间距基准（px） */
export const PAGE_CARD_GAP = 16;

/** Ant Design Row gutter：[横向, 纵向] */
export const PAGE_CARD_GUTTER: [number, number] = [PAGE_CARD_GAP, PAGE_CARD_GAP];

/** 指标区多行 Row：纵向间距由 rowStats gap 承担，避免与 gutter 叠乘 */
export const PAGE_CARD_GUTTER_STAT_ROW: [number, number] = [PAGE_CARD_GAP, 0];
