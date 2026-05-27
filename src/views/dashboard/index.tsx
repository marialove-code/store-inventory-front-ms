import { Typography } from 'antd';
import { DashboardStatCards, DashboardCharts } from './components';
import { useDashboardPage } from './hooks';
import styles from './styles.module.css';

const { Title } = Typography;

/**
 * 数据看板：统计卡 + ECharts 折线/饼/柱状图 + 待办列表（模拟数据）
 */
export default function DashboardPage() {
  const page = useDashboardPage();

  return (
    <div className={styles.pageRoot}>
      <Title level={4} className={`saas-page-header ${styles.pageTitle}`}>
        数据看板
      </Title>

      <DashboardStatCards items={page.statCards} />

      <DashboardCharts
        salesTrendOption={page.salesTrendOption}
        categoryPieOption={page.categoryPieOption}
        hotBarOption={page.hotBarOption}
        todoList={page.todoList}
      />
    </div>
  );
}
