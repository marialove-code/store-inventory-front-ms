import { APP_NAME_EN, APP_TITLE } from '@/constants';
import BrandLogo from './BrandLogo';
import styles from './headerBrand.module.css';

/** 后台顶栏品牌区：main logo + 双行品牌名 */
export function HeaderBrand() {
  return (
    <div className={styles.root}>
      <BrandLogo variant="static" className={styles.logo} alt={APP_NAME_EN} />
      <div className={styles.text}>
        <span className={styles.primary}>{APP_NAME_EN}</span>
        <span className={styles.secondary}>{APP_TITLE}</span>
      </div>
    </div>
  );
}