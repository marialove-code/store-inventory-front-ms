import { Card, Tag, Typography } from 'antd';
import { RightOutlined, RobotOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { DASHBOARD_CARD_STYLE } from '../constants';
import type { AiInsightSummary } from '../types';
import styles from './ai/styles.module.css';

const { Text, Link } = Typography;

interface AiInsightMiniCardProps {
  data: AiInsightSummary;
}

/** AI 洞察卡片（第一行第 5 列，150px） */
export function AiInsightMiniCard({ data }: AiInsightMiniCardProps) {
  const navigate = useNavigate();

  return (
    <Card
      variant="borderless"
      style={DASHBOARD_CARD_STYLE}
      className={styles.aiInsightCard}
      styles={{ body: { padding: '14px 16px', height: '100%' } }}
    >
      <div className={styles.aiInsightHead}>
        <span className={styles.aiInsightTitle}>
          <RobotOutlined className={styles.aiInsightIcon} />
          AI 洞察
        </span>
        <Tag color="processing" className={styles.aiInsightTag}>
          AI
        </Tag>
      </div>

      <Text className={styles.aiInsightSummary}>
        库存整体健康（{data.healthScore} 分）
      </Text>

      <div className={styles.aiInsightFindings}>
        <Text className={styles.aiInsightFindingsLabel}>发现：</Text>
        <ul className={styles.aiInsightList}>
          <li>{data.replenishCount} 个商品建议补货</li>
          <li>{data.slowMovingCount} 个商品存在滞销风险</li>
        </ul>
      </div>

      <Text className={styles.aiInsightSuggestion}>{data.suggestion}</Text>

      <Link
        className={styles.aiInsightLink}
        onClick={() => navigate(data.analysisPath ?? '/stock/warn')}
      >
        查看分析
        <RightOutlined />
      </Link>
    </Card>
  );
}
