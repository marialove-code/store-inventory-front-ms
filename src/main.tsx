import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ThemeProvider from '@/providers/ThemeProvider';
import { initThemeFromStorage } from '@/store/useThemeStore';
import { initScrollbar } from '@/utils';
import './index.css';
import './styles/buttons.css';
import './styles/globalInteraction.css';
import './styles/scrollbar.css';
import './styles/autofill.css';
import './styles/tableScroll.css';
import './styles/typography.css';
import './styles/brandName.css';
import './styles/saasOverrides.css';

initScrollbar();
initThemeFromStorage();

/**
 * 应用入口：挂载 React 根节点，并启用中文语言包与路由。
 */
createRoot(document.getElementById('root')!).render(
  // 已移除 StrictMode，避免开发环境 useEffect 执行两次
  <ThemeProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ThemeProvider>
);