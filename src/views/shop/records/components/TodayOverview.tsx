import {
  DollarOutlined,
  FileTextOutlined,
  InboxOutlined,
  WalletOutlined,
} from '@ant-design/icons';
import { Card } from 'antd';
import type { KeeperTodayStats } from '../../shared/types';
import { formatMoney } from '../../shared/utils';
import homeStyles from '../home.module.css';
import { MetricTile } from './MetricTile';

interface TodayOverviewProps {
  stats: KeeperTodayStats;
  todayProfit: number;
}

export function TodayOverview({ stats, todayProfit }: TodayOverviewProps) {
  return (
    <Card
      title="今日概览"
      bordered={false}
      className={`${homeStyles.panelCard} ${homeStyles.panelFill} ${homeStyles.panelFillMetric}`}
    >
      <div className={`${homeStyles.metricRow} ${homeStyles.metricRow4} ${homeStyles.metricRowFill}`}>
        <MetricTile
          tone="blue"
          icon={<DollarOutlined />}
          label="今日销售额"
          value={formatMoney(stats.revenue)}
        />
        <MetricTile
          tone="green"
          icon={<WalletOutlined />}
          label="今日利润"
          value={formatMoney(todayProfit)}
        />
        <MetricTile
          tone="purple"
          icon={<FileTextOutlined />}
          label="今日订单数"
          value={
            <>
              {stats.orderCount}
              <span className={homeStyles.metricUnit}>单</span>
            </>
          }
        />
        <MetricTile
          tone="orange"
          icon={<InboxOutlined />}
          label="今日出库件数"
          value={
            <>
              {stats.totalQty}
              <span className={homeStyles.metricUnit}>件</span>
            </>
          }
        />
      </div>
    </Card>
  );
}
