import { APP_COPYRIGHT_YEAR, APP_FOOTER_NOTE, APP_ICP_NO, APP_ICP_URL, APP_SLOGAN, APP_TITLE } from '@/constants';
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
          {APP_TITLE}
        </span>
      </header>

      <div className={layout.mainLayout}>
        <section className={layout.brandPanel} aria-label="品牌展示">
          <div className={layout.brandMain}>
            <BrandLogo variant="main" className={layout.mainLogoImg} />
            <div className={layout.brandText}>
              <h1 className={`${brand.brandFont} ${brand.hero} ${styles.loginTitleTypeface}`}>
                {APP_TITLE}
              </h1>
              <p className={brand.slogan}>{APP_SLOGAN}</p>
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
          © {APP_COPYRIGHT_YEAR} {APP_TITLE} 版权所有
          <br />
          {APP_FOOTER_NOTE} |{' '}
          <a
            href={APP_ICP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={layout.pageFooterLink}
          >
            {APP_ICP_NO}
          </a>
        </p>
      </footer>
    </div>
  );
}
