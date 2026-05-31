import { Card, Col, Row, Tag, Typography } from 'antd';
import { RightOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { DASHBOARD_CARD_STYLE } from '../constants';
import type { OpsOverviewItem } from '../types';
import styles from '../styles.module.css';

const { Text } = Typography;

interface DashboardOpsRowProps {
  items: OpsOverviewItem[];
}

/** 第四行：运营概览（3 列等高等宽，160px） */
export function DashboardOpsRow({ items }: DashboardOpsRowProps) {
  const navigate = useNavigate();

  return (
    <Row gutter={[24, 24]} className={styles.gridRowFill}>
      {items.map((item) => (
        <Col xs={24} md={8} key={item.key} className={styles.gridCol}>
          <Card
            variant="borderless"
            style={DASHBOARD_CARD_STYLE}
            className={`${styles.opsCard} ${item.path ? styles.opsCardClickable : ''}`}
            styles={{ body: { padding: '16px 18px', height: '100%' } }}
            onClick={item.path ? () => navigate(item.path!) : undefined}
          >
            <div className={styles.opsHead}>
              <Text className={styles.opsTitle}>{item.title}</Text>
              {item.status && (
                <Tag
                  color={item.statusType === 'success' ? 'success' : item.statusType ?? 'default'}
                  bordered={false}
                  className={styles.opsStatusTag}
                >
                  {item.status}
                </Tag>
              )}
            </div>
            <div className={styles.opsMetric}>
              <Text className={styles.opsMetricLabel}>{item.metricLabel}</Text>
              <Text className={styles.opsMetricValue}>{item.metricValue}</Text>
            </div>
            {item.path && <RightOutlined className={styles.opsArrow} />}
          </Card>
        </Col>
      ))}
    </Row>
  );
}
