import { Button, Card, Input, Space, Tag, Typography } from 'antd';
import { RobotOutlined } from '@ant-design/icons';
import { AI_SQL_EXAMPLES } from '@/mock/ai';
import { SAAS_CARD_STYLE } from '@/constants';
import styles from '../styles.module.css';

const { TextArea } = Input;
const { Text } = Typography;

interface SqlQueryInputProps {
  query: string;
  thinking: boolean;
  onQueryChange: (v: string) => void;
  onRun: (text: string) => void;
}

export function SqlQueryInput({ query, thinking, onQueryChange, onRun }: SqlQueryInputProps) {
  return (
    <Card
      title={
        <>
          <RobotOutlined style={{ color: '#1e5eff', marginRight: 8 }} />
          自然语言输入
          <Tag color="blue" style={{ marginLeft: 8 }}>
            AI
          </Tag>
        </>
      }
      style={SAAS_CARD_STYLE}
      variant="borderless"
      className={styles.inputCard}
    >
      <TextArea
        rows={6}
        placeholder="例如：查询最近7天销量最高商品"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        disabled={thinking}
      />
      <Space style={{ marginTop: 12 }}>
        <Button type="primary" loading={thinking} onClick={() => onRun(query)}>
          生成 SQL 并查询
        </Button>
      </Space>
      <div style={{ marginTop: 12 }}>
        <Text type="secondary">示例：</Text>
        {AI_SQL_EXAMPLES.map((ex) => (
          <Button key={ex} type="link" size="small" onClick={() => onRun(ex)}>
            {ex}
          </Button>
        ))}
      </div>
    </Card>
  );
}
