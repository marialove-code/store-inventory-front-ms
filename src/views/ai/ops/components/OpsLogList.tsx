import { Card, List, Tag, Typography } from 'antd';
import type { AiOpsLogItem } from '@/api/types/ai';
import { SAAS_CARD_STYLE } from '@/constants';
import styles from '../styles.module.css';

const { Text } = Typography;

const levelColor = { error: 'error', warn: 'warning', info: 'default' } as const;

interface OpsLogListProps {
  logs: AiOpsLogItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function OpsLogList({ logs, selectedId, onSelect }: OpsLogListProps) {
  return (
    <Card title="系统异常日志" style={SAAS_CARD_STYLE} variant="borderless">
      <List
        dataSource={logs}
        renderItem={(item) => (
          <Card
            size="small"
            className={`${styles.logCard} ${selectedId === item.id ? styles.logCardActive : ''}`}
            onClick={() => onSelect(item.id)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <Tag color={levelColor[item.level]}>{item.level.toUpperCase()}</Tag>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {item.time}
              </Text>
            </div>
            <Text strong>{item.service}</Text>
            <div>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {item.message}
              </Text>
            </div>
          </Card>
        )}
      />
    </Card>
  );
}
