import { DollarOutlined, FundOutlined, RiseOutlined } from '@ant-design/icons';
import { Card, Select } from 'antd';
import { formatMoney } from '../../shared/utils';
import homeStyles from '../home.module.css';
import { MetricTile } from './MetricTile';

interface RevenueSummaryProps {
  monthRevenue: number;
  quarterRevenue: number;
  yearRevenue: number;
  selectedYear: number;
  yearOptions: number[];
  onYearChange: (year: number) => void;
}

export function RevenueSummary({
  monthRevenue,
  quarterRevenue,
  yearRevenue,
  selectedYear,
  yearOptions,
  onYearChange,
}: RevenueSummaryProps) {
  return (
    <Card
      bordered={false}
      className={`${homeStyles.panelCard} ${homeStyles.panelFill} ${homeStyles.panelFillMetric}`}
      title="收入统计"
      extra={
        <Select
          className={`shop-elder-year-select ${homeStyles.yearSelect}`}
          size="large"
          value={selectedYear}
          options={yearOptions.map((y) => ({ label: `${y}年`, value: y }))}
          onChange={onYearChange}
          style={{ minWidth: 132, width: 132 }}
        />
      }
    >
      <div className={`${homeStyles.metricRow} ${homeStyles.metricRow3} ${homeStyles.metricRowFill}`}>
        <MetricTile
          tone="blue"
          icon={<DollarOutlined />}
          label="本月累计销售额"
          value={formatMoney(monthRevenue)}
        />
        <MetricTile
          tone="green"
          icon={<FundOutlined />}
          label="本季度累计销售额"
          value={formatMoney(quarterRevenue)}
        />
        <MetricTile
          tone="orange"
          icon={<RiseOutlined />}
          label="本年度累计销售额"
          value={formatMoney(yearRevenue)}
        />
      </div>
    </Card>
  );
}
