import { Card, Col, Row, Segmented } from 'antd';
import type { EChartsOption } from 'echarts';
import { DASHBOARD_CARD_STYLE, SALES_TREND_PERIOD_OPTIONS, type SalesTrendPeriod } from '../constants';
import type { DashboardTodoItem } from '../types';
import { DashboardTodoPanel } from './DashboardTodoPanel';
import { EChartPanel } from './EChartPanel';
import styles from '../styles.module.css';

interface DashboardBusinessRowProps {
  salesTrendOption: EChartsOption;
  salesPeriod: SalesTrendPeriod;
  onSalesPeriodChange: (period: SalesTrendPeriod) => void;
  todoList: DashboardTodoItem[];
}

/** 第二行：销售趋势（70%）+ 待办事项（30%），高度 400px */
export function DashboardBusinessRow({
  salesTrendOption,
  salesPeriod,
  onSalesPeriodChange,
  todoList,
}: DashboardBusinessRowProps) {
  return (
    <Row gutter={[16, 16]} className={styles.gridRowFill}>
      <Col xs={24} xl={17} className={styles.gridCol}>
        <Card
          title="销售趋势分析"
          variant="borderless"
          style={DASHBOARD_CARD_STYLE}
          className={styles.panelCard}
          extra={
            <Segmented
              size="small"
              options={SALES_TREND_PERIOD_OPTIONS}
              value={salesPeriod}
              onChange={(v) => onSalesPeriodChange(v as SalesTrendPeriod)}
            />
          }
        >
          <EChartPanel option={salesTrendOption} autoHeight />
        </Card>
      </Col>
      <Col xs={24} xl={7} className={styles.gridCol}>
        <DashboardTodoPanel items={todoList} />
      </Col>
    </Row>
  );
}
