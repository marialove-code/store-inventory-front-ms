import layout from '@/assets/styles/auth/authPageLayout.module.css';
import topBarStyles from '@/assets/styles/auth/authTopBar.module.css';
import brand from '@/assets/styles/auth/authBranding.module.css';
import { AuthPageBackground } from '@/components/business';
import { BrandLogo } from '@/components/brand';
import { LoginForm } from './components/LoginForm';
import { useLoginPage } from './hooks/useLoginPage';
import styles from './styles.module.css';

export default function LoginPage() {
  const { form, loginPhase, isSubmitting, handleLogin, handleKeyDown } = useLoginPage();

  return (
    <div
      className={`${layout.pageRoot} ${loginPhase === 'leaving' ? styles.pageLeaving : ''}`}
    >
      <AuthPageBackground />

      <header className={topBarStyles.topBar}>
        <BrandLogo variant="mark" className={topBarStyles.topLogoImg} />
        <span className={`${brand.brandFont} ${brand.header} ${styles.loginTitleTypeface}`}>
          智联数贸平台
        </span>
      </header>

      <div className={layout.mainLayout}>
        <section className={layout.brandPanel} aria-label="品牌展示">
          <div className={layout.brandMain}>
            <BrandLogo variant="main" className={layout.mainLogoImg} />
            <div className={layout.brandText}>
              <h1 className={`${brand.brandFont} ${brand.hero} ${styles.loginTitleTypeface}`}>
                智联数贸平台
              </h1>
              <p className={brand.slogan}>智慧互联 · 数贸赋能</p>
            </div>
          </div>
        </section>

        <LoginForm
          form={form}
          loginPhase={loginPhase}
          isSubmitting={isSubmitting}
          onFinish={handleLogin}
          onKeyDown={handleKeyDown}
        />
      </div>

      <footer className={layout.pageFooter}>
        <p className={layout.pageFooterText}>
          © 2024 智联数贸平台 版权所有 | 粤ICP备202400000000号-1 | 粤公网安备 440000020200000号
        </p>
      </footer>
    </div>
  );
}
