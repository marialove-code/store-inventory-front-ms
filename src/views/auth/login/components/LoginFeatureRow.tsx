import styles from '../styles.module.css';

const FEATURES = [
  {
    key: 'connect',
    label: '智能连接',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3C8.5 3 6 5.2 6 8.2c0 2.2 1.4 4.1 3.5 4.8V18h5V13c2.1-.7 3.5-2.6 3.5-4.8C18 5.2 15.5 3 12 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M9.5 10.5c.8-.8 2.2-.8 3 0M10 7.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'code',
    label: '技术研发',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M8 8 4 12l4 4M16 8l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 6 11 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'lab',
    label: '实验探索',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M9 4h6l1 5H8l1-5ZM8 9h8l2 9H6l2-9Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M10 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'project',
    label: '项目实践',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="5" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 5v14M15 5v14M5 9h14M5 15h14" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
] as const;

/** 底部四列能力图标（线框风格） */
export function LoginFeatureRow() {
  return (
    <div className={styles.featureRow}>
      {FEATURES.map((item) => (
        <div key={item.key} className={styles.featureItem}>
          <span className={styles.featureIcon}>{item.icon}</span>
          <span className={styles.featureLabel}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
