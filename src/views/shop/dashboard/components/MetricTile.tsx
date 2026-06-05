import type { ReactNode } from 'react';
import homeStyles from '../home.module.css';

export type MetricTone = 'blue' | 'green' | 'purple' | 'orange';

const TONE_CLASS: Record<MetricTone, string> = {
  blue: homeStyles.tileBlue,
  green: homeStyles.tileGreen,
  purple: homeStyles.tilePurple,
  orange: homeStyles.tileOrange,
};

interface MetricTileProps {
  tone: MetricTone;
  icon: ReactNode;
  label: string;
  value: ReactNode;
}

export function MetricTile({ tone, icon, label, value }: MetricTileProps) {
  return (
    <div className={`${homeStyles.metricTile} ${TONE_CLASS[tone]}`}>
      <div className={homeStyles.metricIconWrap}>{icon}</div>
      <div className={homeStyles.metricLabel}>{label}</div>
      <div className={homeStyles.metricValue}>{value}</div>
    </div>
  );
}
