import { useEffect } from 'react';
import { APP_TITLE } from '@/constants/appTitle';

/** 设置浏览器标签页标题（仅 UI 文案） */
export function useDocumentTitle(title: string = APP_TITLE) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
