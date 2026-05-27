import { Card, Col, Row, Statistic, Typography } from 'antd';
import {
  RiseOutlined,
  DatabaseOutlined,
  WarningOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import {
  ADMIN_PRIMARY,
  ADMIN_TEXT_MUTED,
  ADMIN_TEXT_TITLE,
  SAAS_CARD_STYLE,
} from '@/constants';
import styles from '../styles.module.css';

const { Text } = Typography;

const cardStyle = SAAS_CARD_STYLE;

export function DashboardStatCards() {
  return (
    <Row gutter={[16, 16]} className={styles.statRow}>
      <Col xs={24} sm={12} lg={6}>
        <Card styles={{ body: { padding: '20px 24px' } }} style={cardStyle} variant="borderless">
          <Statistic
            title={<Text style={{ color: ADMIN_TEXT_MUTED }}>今日销售额</Text>}
            value={19520}
            prefix={<RiseOutlined style={{ color: ADMIN_PRIMARY, marginRight: 8 }} />}
            suffix="元"
            valueStyle={{ color: ADMIN_TEXT_TITLE, fontWeight: 600 }}
          />
          <Text type="secondary" style={{ fontSize: 12 }}>
            较昨日 +8.2%
          </Text>
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card styles={{ body: { padding: '20px 24px' } }} style={cardStyle} variant="borderless">
          <Statistic
            title={<Text style={{ color: ADMIN_TEXT_MUTED }}>总库存数量</Text>}
            value={42860}
            prefix={<DatabaseOutlined style={{ color: ADMIN_PRIMARY, marginRight: 8 }} />}
            suffix="件"
            valueStyle={{ color: ADMIN_TEXT_TITLE, fontWeight: 600 }}
          />
          <Text type="secondary" style={{ fontSize: 12 }}>
            含在途 1,240 件
          </Text>
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card styles={{ body: { padding: '20px 24px' } }} style={cardStyle} variant="borderless">
          <Statistic
            title={<Text style={{ color: ADMIN_TEXT_MUTED }}>低库存预警</Text>}
            value={37}
            prefix={<WarningOutlined style={{ color: '#ff7d00', marginRight: 8 }} />}
            suffix="SKU"
            valueStyle={{ color: ADMIN_TEXT_TITLE, fontWeight: 600 }}
          />
          <Text type="secondary" style={{ fontSize: 12 }}>
            建议本周内补货
          </Text>
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card styles={{ body: { padding: '20px 24px' } }} style={cardStyle} variant="borderless">
          <Statistic
            title={<Text style={{ color: ADMIN_TEXT_MUTED }}>今日订单数</Text>}
            value={142}
            prefix={<FileTextOutlined style={{ color: ADMIN_PRIMARY, marginRight: 8 }} />}
            suffix="单"
            valueStyle={{ color: ADMIN_TEXT_TITLE, fontWeight: 600 }}
          />
          <Text type="secondary" style={{ fontSize: 12 }}>
            待发货 23 单
          </Text>
        </Card>
      </Col>
    </Row>
  );
}
