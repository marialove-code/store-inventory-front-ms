import { Card, Col, Row, Typography } from 'antd';
import {
  DatabaseOutlined,
  FileTextOutlined,
  RiseOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { DASHBOARD_CARD_STYLE } from '../constants';
import type { AiInsightSummary, DashboardStatItem } from '../types';
import { compareTextClass, formatAmount, formatCurrency } from '../utils';
import { AiInsightMiniCard } from './AiInsightMiniCard';
import styles from '../styles.module.css';

const { Text } = Typography;

const iconMap: Record<string, React.ReactNode> = {
  todaySales: <RiseOutlined className={styles.statIcon} />,
  todayOrders: <FileTextOutlined className={styles.statIcon} />,
  stockTotal: <DatabaseOutlined className={styles.statIcon} />,
  warnCount: <WarningOutlined className={`${styles.statIcon} ${styles.statIconDanger}`} />,
};

interface DashboardStatCardsProps {
  items: DashboardStatItem[];
  aiInsight: AiInsightSummary;
}

/** 第一行：4 个业务指标 + 1 个 AI 建议（5 列等宽） */
export function DashboardStatCards({ items, aiInsight }: DashboardStatCardsProps) {
  return (
    <Row gutter={[24, 24]} className={styles.gridRow}>
      {items.map((item) => (
        <Col xs={24} sm={12} flex="1 1 0" key={item.key} className={styles.gridCol}>
          <Card
            variant="borderless"
            style={DASHBOARD_CARD_STYLE}
            className={`${styles.statCard} ${item.danger ? styles.statCardDanger : ''}`}
            styles={{ body: { padding: '16px 18px', height: '100%' } }}
          >
            <div className={styles.statHead}>
              <Text className={styles.statTitle}>{item.title}</Text>
              {iconMap[item.key]}
            </div>
            <div className={styles.statValue}>
              <span
                className={`${styles.statNumber} ${item.danger ? styles.statNumberDanger : ''} ${item.currency ? styles.statNumberPrimary : ''}`}
              >
                {item.currency && typeof item.value === 'number'
                  ? formatCurrency(item.value)
                  : typeof item.value === 'number'
                    ? formatAmount(item.value)
                    : item.value}
              </span>
              {item.suffix && <span className={styles.statSuffix}>{item.suffix}</span>}
            </div>
            {item.ringCompare && (
              <div
                className={`${styles.compareLine} ${styles[compareTextClass(item.ringCompare, item.danger)]}`}
              >
                {item.ringCompare}
              </div>
            )}
          </Card>
        </Col>
      ))}
      <Col xs={24} sm={12} flex="1 1 0" className={styles.gridCol}>
        <AiInsightMiniCard data={aiInsight} />
      </Col>
    </Row>
  );
}
