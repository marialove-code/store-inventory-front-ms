import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { APP_COPYRIGHT_YEAR, APP_FOOTER_NOTE, APP_ICP_NO, APP_ICP_URL, APP_TITLE } from '@/constants';
import { LoginAiLogo } from './login/components/LoginAiLogo';
import { LoginBrandPanel } from './login/components/LoginBrandPanel';
import { LoginVisualBg } from './login/components/LoginVisualBg';
import styles from './login/styles.module.css';

export type AuthShellContext = {
  setShellLeaving: (leaving: boolean) => void;
};

/** 登录 / 注册共享外壳 — 切换路由时仅替换右侧表单 */
export default function AuthShell() {
  const [shellLeaving, setShellLeaving] = useState(false);

  return (
    <div className={`${styles.pageRoot} ${shellLeaving ? styles.pageLeaving : ''}`}>
      <LoginVisualBg />

      <header className={styles.topBar}>
        <LoginAiLogo size="sm" className={styles.topLogo} />
        <span className={styles.topBrandName}>{APP_TITLE}</span>
      </header>

      <div className={styles.mainLayout}>
        <LoginBrandPanel />
        <Outlet context={{ setShellLeaving } satisfies AuthShellContext} />
      </div>

      <footer className={styles.pageFooter}>
        <p className={styles.pageFooterText}>
          © {APP_COPYRIGHT_YEAR} {APP_TITLE} 版权所有
        </p>
        <p className={styles.pageFooterText}>
          {APP_FOOTER_NOTE} |{' '}
          <a href={APP_ICP_URL} target="_blank" rel="noopener noreferrer" className={styles.pageFooterLink}>
            {APP_ICP_NO}
          </a>
        </p>
      </footer>
    </div>
  );
}
