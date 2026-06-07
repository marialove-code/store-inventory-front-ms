import { motion } from 'framer-motion';
import { APP_TITLE, APP_NAME_EN, APP_SLOGAN } from '@/constants';
import styles from '../styles.module.css';
import { LoginAiLogo } from './LoginAiLogo';
import { LoginFeatureRow } from './LoginFeatureRow';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

/** 左侧品牌展示区 */
export function LoginBrandPanel() {
  return (
    <section className={styles.brandPanel} aria-label="品牌展示">
      <div className={styles.brandContent}>
        <div className={styles.logoWrap}>
          <motion.span
            className={styles.logoFloatCubeLg}
            aria-hidden
            animate={{ y: [0, -14, 0], rotate: [14, 20, 14] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className={styles.logoFloatCubeSm}
            aria-hidden
            animate={{ y: [0, 10, 0], rotate: [-10, -16, -10] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          />
          <LoginAiLogo size="lg" className={styles.heroLogo} />
        </div>

        <motion.h1
          className={styles.brandTitle}
          custom={0}
          initial="hidden"
          animate="show"
          variants={fadeUp}
        >
          {APP_TITLE}
        </motion.h1>

        <motion.p className={styles.brandTitleEn} custom={1} initial="hidden" animate="show" variants={fadeUp}>
          {APP_NAME_EN}
        </motion.p>

        <motion.p className={styles.brandSubtitle} custom={2} initial="hidden" animate="show" variants={fadeUp}>
          {APP_SLOGAN}
        </motion.p>

        <motion.div custom={3} initial="hidden" animate="show" variants={fadeUp}>
          <LoginFeatureRow />
        </motion.div>
      </div>
    </section>
  );
}
