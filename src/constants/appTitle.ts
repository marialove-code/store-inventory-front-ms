/** 浏览器标签页 / 站点统一标题 */
export const APP_TITLE = '半只兔子的开发日记';

/** 英文品牌名 */
export const APP_NAME_EN = 'Half Rabbit Diary';

/** 品牌标语（登录 / 注册页） */
export const APP_SLOGAN = '记录 · 实践 · 成长';

/** 页脚说明文案 */
export const APP_FOOTER_NOTE = '个人开发学习与技术研究使用';

/** ICP 备案（跳转工信部备案查询） */
export const APP_ICP_NO = '黑ICP备2026006196号-1';
export const APP_ICP_URL = 'https://beian.miit.gov.cn/';

/** 版权年份 */
export const APP_COPYRIGHT_YEAR = 2026;

/** AI 助手名称 */
export const APP_ASSISTANT_NAME = '兔子小助手';

/** 全站页面标题（统一为站点名） */
export function resolveDocumentTitle(): string {
  return APP_TITLE;
}
