import type { ReactNode } from 'react';
import { Card } from 'antd';
import { MONITOR_CARD_STYLE, MONITOR_STAT_CARD_BODY } from '../constants';
import styles from '../styles.module.css';

interface MonitorStatCardProps {
  title: string;
  /** 右上角装饰图标，请配合 styles.statIcon 等样式类 */
  icon: ReactNode;
  children: ReactNode;
  /** 是否使用 statCardInner 布局（含进度条、附加说明等） */
  inner?: boolean;
  extra?: ReactNode;
}

/** 监控指标小卡：标题行 + 右上角图标，对齐首页统计卡风格 */
export function MonitorStatCard({ title, icon, children, inner, extra }: MonitorStatCardProps) {
  const body = (
    <>
      <div className={styles.statHead}>
        <span className={styles.statTitle}>{title}</span>
        {icon}
      </div>
      {children}
      {extra != null && <div className={styles.statCardExtra}>{extra}</div>}
    </>
  );

  return (
    <Card
      variant="borderless"
      style={MONITOR_CARD_STYLE}
      className={styles.statCard}
      styles={{ body: MONITOR_STAT_CARD_BODY }}
    >
      {inner ? <div className={styles.statCardInner}>{body}</div> : body}
    </Card>
  );
}
