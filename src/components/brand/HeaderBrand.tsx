import { APP_NAME_EN, APP_TITLE } from '@/constants';
import { LoginAiLogo } from '@/views/auth/login/components/LoginAiLogo';
import styles from './headerBrand.module.css';

/** 后台顶栏品牌区 */
export function HeaderBrand() {
  return (
    <div className={styles.root}>
      <LoginAiLogo size="sm" className={styles.logo} />
      <div className={styles.text}>
        <span className={styles.primary}>{APP_NAME_EN}</span>
        <span className={styles.secondary}>{APP_TITLE}</span>
      </div>
    </div>
  );
}
