import { Card, Col, Row, Typography } from 'antd';
import {
  DatabaseOutlined,
  FileTextOutlined,
  RiseOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { SAAS_CARD_STYLE } from '@/constants';
import type { DashboardStatItem } from '../types';
import { compareTextClass, formatAmount } from '../utils';
import styles from '../styles.module.css';

const { Text } = Typography;

const iconMap: Record<string, React.ReactNode> = {
  orderAmount: <RiseOutlined className={styles.statIcon} />,
  stockTotal: <DatabaseOutlined className={styles.statIcon} />,
  warnCount: <WarningOutlined className={styles.statIcon} />,
  orderCount: <FileTextOutlined className={styles.statIcon} />,
};

interface DashboardStatCardsProps {
  items: DashboardStatItem[];
}

function CompareLine({ text }: { text?: string }) {
  if (!text) return null;
  const cls = styles[compareTextClass(text) as keyof typeof styles];
  return <div className={`${styles.compareLine} ${cls || ''}`}>{text}</div>;
}

export function DashboardStatCards({ items }: DashboardStatCardsProps) {
  return (
    <Row gutter={[16, 16]} className={styles.statRow}>
      {items.map((item) => (
        <Col xs={24} sm={12} lg={6} key={item.key} className={styles.statCol}>
          <Card
            variant="borderless"
            style={SAAS_CARD_STYLE}
            className={styles.statCard}
            styles={{ body: { padding: '20px 22px', height: '100%' } }}
          >
            <div className={styles.statHead}>
              <Text className={styles.statTitle}>{item.title}</Text>
              {iconMap[item.key]}
            </div>
            <div className={styles.statValue}>
              <span className={styles.statNumber}>
                {typeof item.value === 'number' ? formatAmount(item.value) : item.value}
              </span>
              {item.suffix && <span className={styles.statSuffix}>{item.suffix}</span>}
            </div>
            <div className={styles.statCompare}>
              <CompareLine text={item.ringCompare} />
              {item.yearCompare && <CompareLine text={item.yearCompare} />}
            </div>
            <div className={styles.statFooter}>
              {item.extraNote ? (
                <Text type="secondary" className={styles.statNote}>
                  {item.extraNote}
                </Text>
              ) : (
                <span className={styles.statNotePlaceholder} />
              )}
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
