import { Card, Col, List, Row, Tag, Typography } from 'antd';
import type { EChartsOption } from 'echarts';
import { SAAS_CARD_STYLE, ADMIN_TEXT_TITLE } from '@/constants';
import { TODO_TYPE_MAP } from '../constants';
import type { TodoItem } from '../types';
import { EChartPanel } from './EChartPanel';
import styles from '../styles.module.css';

const { Text } = Typography;

interface DashboardChartsProps {
  salesTrendOption: EChartsOption;
  categoryPieOption: EChartsOption;
  hotBarOption: EChartsOption;
  todoList: TodoItem[];
}

export function DashboardCharts({
  salesTrendOption,
  categoryPieOption,
  hotBarOption,
  todoList,
}: DashboardChartsProps) {
  return (
    <>
      <Row gutter={[16, 16]} className={`${styles.chartRow} ${styles.equalHeightRow}`}>
        <Col xs={24} lg={16} className={styles.equalHeightCol}>
          <Card title="近 7 天销售趋势" style={SAAS_CARD_STYLE} variant="borderless" className={styles.panelCard}>
            <EChartPanel option={salesTrendOption} height={300} />
          </Card>
        </Col>
        <Col xs={24} lg={8} className={styles.equalHeightCol}>
          <Card title="商品分类库存占比" style={SAAS_CARD_STYLE} variant="borderless" className={styles.panelCard}>
            <EChartPanel option={categoryPieOption} height={300} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} className={styles.equalHeightRow}>
        <Col xs={24} lg={14} className={styles.equalHeightCol}>
          <Card title="热销商品 Top10" style={SAAS_CARD_STYLE} variant="borderless" className={styles.panelCard}>
            <EChartPanel option={hotBarOption} height={320} />
          </Card>
        </Col>
        <Col xs={24} lg={10} className={styles.equalHeightCol}>
          <Card
            title="待办事项"
            style={SAAS_CARD_STYLE}
            variant="borderless"
            className={`${styles.panelCard} ${styles.todoCard}`}
          >
            <List
              itemLayout="horizontal"
              dataSource={todoList}
              renderItem={(item) => {
                const meta = TODO_TYPE_MAP[item.docType];
                return (
                  <List.Item className={styles.todoItem}>
                    <List.Item.Meta
                      title={<Text className={styles.todoTitle}>{item.title}</Text>}
                      description={
                        <Text type="secondary" className={styles.todoDesc}>
                          {item.time}
                        </Text>
                      }
                    />
                    <Tag color={meta.color} className={styles.todoTag}>
                      {meta.label}
                    </Tag>
                  </List.Item>
                );
              }}
            />
          </Card>
        </Col>
      </Row>
    </>
  );
}
