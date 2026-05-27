import { Card, Empty, Table, Typography } from 'antd';
import type { AiSqlParseResult } from '@/mock/ai';
import { SAAS_CARD_STYLE } from '@/constants';
import styles from '../styles.module.css';

const { Text } = Typography;

interface SqlResultViewProps {
  result: AiSqlParseResult | null;
  thinking: boolean;
}

export function SqlResultView({ result, thinking }: SqlResultViewProps) {
  if (!result && !thinking) {
    return (
      <Card style={SAAS_CARD_STYLE} variant="borderless" className={styles.inputCard}>
        <Empty description="输入问题后，右侧将展示 AI 生成的 SQL" />
      </Card>
    );
  }

  if (thinking) {
    return (
      <Card style={SAAS_CARD_STYLE} variant="borderless" className={styles.inputCard}>
        <Text type="secondary">AI 正在生成 SQL 与模拟结果…</Text>
      </Card>
    );
  }

  if (!result) return null;

  return (
    <Card
      title="SQL 结果"
      style={SAAS_CARD_STYLE}
      variant="borderless"
      className={styles.inputCard}
    >
      <Text type="secondary">以下为演示 mock，不会连接真实数据库</Text>
      <pre className={styles.sqlBlock}>{result.sql}</pre>
    </Card>
  );
}

export function SqlDataTable({ result }: { result: AiSqlParseResult | null }) {
  if (!result) return null;

  return (
    <Card
      title="查询结果"
      style={SAAS_CARD_STYLE}
      variant="borderless"
      className={styles.resultCard}
    >
      <Table
        rowKey={(_, i) => String(i)}
        size="small"
        pagination={false}
        columns={result.columns}
        dataSource={result.rows}
      />
    </Card>
  );
}
