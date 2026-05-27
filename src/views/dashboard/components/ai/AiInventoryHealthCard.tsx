import { Card, Col, Progress, Row, Tag, Typography } from 'antd';
import { RobotOutlined, WarningOutlined } from '@ant-design/icons';
import { SAAS_CARD_STYLE } from '@/constants';
import { mockInventoryHealth } from '@/mock/ai';
import styles from './styles.module.css';

const { Text, Title } = Typography;

const riskColor = { high: 'error', medium: 'warning', low: 'default' } as const;

/** AI 库存健康度分析卡片 */
export function AiInventoryHealthCard() {
  const data = mockInventoryHealth;

  return (
    <Card
      className={styles.aiHealthCard}
      style={SAAS_CARD_STYLE}
      variant="borderless"
      title={
        <span>
          <RobotOutlined style={{ color: '#1e5eff', marginRight: 8 }} />
          AI 库存健康分析
          <Tag color="purple" style={{ marginLeft: 8 }}>
            AI
          </Tag>
        </span>
      }
    >
      <Row gutter={[24, 16]}>
        <Col xs={24} md={6}>
          <div className={styles.scoreBlock}>
            <Progress
              type="dashboard"
              percent={data.score}
              strokeColor={{ '0%': '#1e5eff', '100%': '#5ea8ff' }}
              size={120}
            />
            <div className={styles.scoreNum}>{data.score}</div>
            <Text type="secondary">健康评分 · {data.scoreLabel}</Text>
          </div>
        </Col>

        <Col xs={24} md={9}>
          <Title level={5} style={{ marginTop: 0, fontSize: 14 }}>
            <WarningOutlined style={{ color: '#ef4444', marginRight: 6 }} />
            高风险商品
          </Title>
          {data.highRiskProducts.map((p) => (
            <div key={p.name} className={styles.riskItem}>
              <Text>{p.name}</Text>
              <span>
                <Text type="secondary" style={{ marginRight: 8 }}>
                  库存 {p.stock} / 预警 {p.warn}
                </Text>
                <Tag color={riskColor[p.risk]}>{p.risk === 'high' ? '高' : '中'}</Tag>
              </span>
            </div>
          ))}
        </Col>

        <Col xs={24} md={9}>
          <Title level={5} style={{ marginTop: 0, fontSize: 14 }}>
            周转率分析
          </Title>
          {data.turnover.map((t) => (
            <div key={t.label} className={styles.turnoverItem}>
              <Text type="secondary">{t.label}</Text>
              <Text strong>{t.value}</Text>
            </div>
          ))}
        </Col>
      </Row>

      <Title level={5} style={{ marginTop: 16, fontSize: 14 }}>
        AI 建议
      </Title>
      <ul className={styles.suggestList}>
        {data.suggestions.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </Card>
  );
}
