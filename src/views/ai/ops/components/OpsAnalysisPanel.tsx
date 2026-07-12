import { Card, Empty, Tag, Typography } from 'antd';
import { RobotOutlined } from '@ant-design/icons';
import type { AiOpsLogItem } from '@/api/types/ai';
import { SAAS_CARD_STYLE } from '@/constants';
import styles from '../styles.module.css';

const { Paragraph, Title } = Typography;

const riskMap = {
  high: { color: 'error', label: '高风险' },
  medium: { color: 'warning', label: '中风险' },
  low: { color: 'default', label: '低风险' },
} as const;

interface OpsAnalysisPanelProps {
  log: AiOpsLogItem | undefined;
}

export function OpsAnalysisPanel({ log }: OpsAnalysisPanelProps) {
  if (!log) {
    return (
      <Card style={SAAS_CARD_STYLE} variant="borderless" className={styles.analysisPanel}>
        <Empty description="请选择左侧日志" />
      </Card>
    );
  }

  const risk = riskMap[log.risk];

  return (
    <Card
      className={styles.analysisPanel}
      style={SAAS_CARD_STYLE}
      variant="borderless"
      title={
        <>
          <RobotOutlined style={{ color: '#1e5eff', marginRight: 8 }} />
          AI 分析面板
          <Tag color="purple" style={{ marginLeft: 8 }}>
            AI
          </Tag>
        </>
      }
      extra={<Tag color={risk.color}>{risk.label}</Tag>}
    >
      <Title level={5} style={{ marginTop: 0 }}>
        {log.service} · {log.message}
      </Title>

      <div className={styles.analysisBlock}>
        <div className={styles.analysisTitle}>原因分析</div>
        <Paragraph className={styles.analysisBody}>{log.analysis}</Paragraph>
      </div>

      <div className={styles.analysisBlock}>
        <div className={styles.analysisTitle}>推荐解决方案</div>
        <Paragraph className={styles.analysisBody}>{log.solution}</Paragraph>
      </div>
    </Card>
  );
}
