import { Card, Empty } from 'antd';
import type { EChartsOption } from 'echarts';
import { EChartPanel } from '@/views/dashboard/components/EChartPanel';
import homeStyles from '../home.module.css';

interface HotTop5Props {
  option: EChartsOption;
  empty?: boolean;
}

export function HotTop5({ option, empty }: HotTop5Props) {
  return (
    <Card title="畅销商品 TOP5" bordered={false} className={`${homeStyles.panelCard} ${homeStyles.panelFill}`}>
      <div className={homeStyles.chartCardBody}>
        {empty ? (
          <Empty description="暂无销售数据" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <div className={homeStyles.chartWrap}>
            <EChartPanel option={option} autoHeight />
          </div>
        )}
      </div>
    </Card>
  );
}
