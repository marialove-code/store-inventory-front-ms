import { Card, Col, List, Row, Tag, Typography } from 'antd';
import { Line, Pie, Column } from '@ant-design/plots';
import { ADMIN_TEXT_TITLE, SAAS_CARD_STYLE } from '@/constants';
import type { useDashboardPage } from '../hooks/useDashboardPage';
import styles from '../styles.module.css';

const { Text } = Typography;

const cardStyle = SAAS_CARD_STYLE;

type DashboardChartsProps = {
  lineConfig: ReturnType<typeof useDashboardPage>['lineConfig'];
  pieConfig: ReturnType<typeof useDashboardPage>['pieConfig'];
  columnConfig: ReturnType<typeof useDashboardPage>['columnConfig'];
  todoList: ReturnType<typeof useDashboardPage>['todoList'];
};

export function DashboardCharts({ lineConfig, pieConfig, columnConfig, todoList }: DashboardChartsProps) {
  return (
    <>
      <Row gutter={[16, 16]} className={styles.chartRow}>
        <Col xs={24} lg={16}>
          <Card title="销售趋势（近 7 天）" style={cardStyle} variant="borderless">
            <Line {...lineConfig} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="配件库存占比" style={cardStyle} variant="borderless">
            <Pie {...pieConfig} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <Card title="热销配件 Top10" style={cardStyle} variant="borderless">
            <Column {...columnConfig} />
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title="待办事项 / 待处理单据" style={cardStyle} variant="borderless">
            <List
              itemLayout="horizontal"
              dataSource={todoList}
              renderItem={(item) => (
                <List.Item className={styles.todoItem}>
                  <List.Item.Meta
                    title={<Text style={{ color: ADMIN_TEXT_TITLE }}>{item.title}</Text>}
                    description={
                      <Text type="secondary" className={styles.todoDesc}>
                        {item.time}
                      </Text>
                    }
                  />
                  <Tag color="processing">{item.type}</Tag>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </>
  );
}
