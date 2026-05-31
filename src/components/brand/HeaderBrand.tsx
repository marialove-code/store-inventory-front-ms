import BrandLogo from './BrandLogo';
import styles from './headerBrand.module.css';

/** 后台顶栏品牌区：main logo + 双行品牌名 */
export function HeaderBrand() {
  return (
    <div className={styles.root}>
      <BrandLogo variant="static" className={styles.logo} alt="Zhilink SCM" />
      <div className={styles.text}>
        <span className={styles.primary}>Zhilink SCM</span>
        <span className={styles.secondary}>智联数贸平台</span>
      </div>
    </div>
  );
}