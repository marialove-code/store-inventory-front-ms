import { DashboardStatCards, DashboardCharts } from './components';
import { AiInventoryHealthCard } from './components/ai';
import { useDashboardPage, useSalesTrendWithForecast } from './hooks';
import styles from './styles.module.css';

/**
 * 首页看板：统计卡 + ECharts 折线/饼/柱状图 + 待办列表（模拟数据）
 */
export default function DashboardPage() {
  const page = useDashboardPage();
  const salesTrendWithForecast = useSalesTrendWithForecast(page.salesTrendOption);

  return (
    <div className={styles.pageRoot}>
      <DashboardStatCards items={page.statCards} />

      <AiInventoryHealthCard />

      <DashboardCharts
        salesTrendOption={salesTrendWithForecast}
        categoryPieOption={page.categoryPieOption}
        hotBarOption={page.hotBarOption}
        todoList={page.todoList}
      />
    </div>
  );
}
