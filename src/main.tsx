import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider, App as AntdApp } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import App from './App';
import './index.css';

/**
 * 应用入口：挂载 React 根节点，并启用中文语言包与路由。
 */
createRoot(document.getElementById('root')!).render(
  // 已移除 StrictMode，避免开发环境 useEffect 执行两次
  <ConfigProvider locale={zhCN}>
    <AntdApp>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AntdApp>
  </ConfigProvider>
);