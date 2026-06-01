import { Card, Col, Row } from 'antd';
import type { EChartsOption } from 'echarts';
import { DASHBOARD_CARD_STYLE } from '../constants';
import { EChartPanel } from './EChartPanel';
import styles from '../styles.module.css';

interface DashboardAnalysisRowProps {
  hotBarOption: EChartsOption;
  categoryPieOption: EChartsOption;
}

/** 第三行：热销 TOP5（60%）+ 分类占比（40%），高度 320px */
export function DashboardAnalysisRow({ hotBarOption, categoryPieOption }: DashboardAnalysisRowProps) {
  return (
    <Row gutter={[16, 16]} className={styles.gridRowFill}>
      <Col xs={24} xl={14} className={styles.gridCol}>
        <Card
          title="热销商品 TOP5"
          variant="borderless"
          style={DASHBOARD_CARD_STYLE}
          className={styles.panelCard}
        >
          <EChartPanel option={hotBarOption} autoHeight />
        </Card>
      </Col>
      <Col xs={24} xl={10} className={styles.gridCol}>
        <Card
          title="商品分类占比"
          variant="borderless"
          style={DASHBOARD_CARD_STYLE}
          className={styles.panelCard}
        >
          <EChartPanel option={categoryPieOption} autoHeight />
        </Card>
      </Col>
    </Row>
  );
}
