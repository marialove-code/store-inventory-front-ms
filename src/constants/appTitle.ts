/** 浏览器标签页 / 站点统一标题 */
export const APP_TITLE = '智联数贸平台';

/** ICP 备案（跳转工信部备案查询） */
export const APP_ICP_NO = '黑ICP备2026006196号';
export const APP_ICP_URL = 'https://beian.miit.gov.cn/';

/** 版权年份 */
export const APP_COPYRIGHT_YEAR = 2026;

/** 全站页面标题（统一为站点名） */
export function resolveDocumentTitle(): string {
  return APP_TITLE;
}
