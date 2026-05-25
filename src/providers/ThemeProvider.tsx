import { useMemo, type ReactNode } from 'react';
import { ConfigProvider, App as AntdApp } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { createAdminAntdTheme } from '@/constants';
import useThemeStore from '@/store/useThemeStore';

type ThemeProviderProps = {
  children: ReactNode;
};

/** 全局主题：Ant Design ConfigProvider + 文档 data-theme */
export default function ThemeProvider({ children }: ThemeProviderProps) {
  const mode = useThemeStore((s) => s.mode);
  const antdTheme = useMemo(() => createAdminAntdTheme(mode), [mode]);

  return (
    <ConfigProvider locale={zhCN} theme={antdTheme}>
      <AntdApp>{children}</AntdApp>
    </ConfigProvider>
  );
}
