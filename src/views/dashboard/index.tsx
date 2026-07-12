import {
  DashboardStatCards,
  DashboardBusinessRow,
  DashboardAnalysisRow,
  DashboardOpsRow,
} from './components';
import { useDashboardPage } from './hooks';
import styles from './styles.module.css';

/** 首页看板：核心指标 → 销售趋势与待办 → 分析图表 → 运营概览 */
export default function DashboardPage() {
  const page = useDashboardPage();

  return (
    <div className={styles.pageRoot}>
      {page.loading && page.statCards.length === 0 ? (
        <div className={styles.pageLoadingHint}>工作台数据加载中…</div>
      ) : null}
      <section className={styles.rowStats}>
        <DashboardStatCards items={page.statCards} aiInsight={page.aiInsight} />
      </section>
      <section className={styles.rowFlexPrimary}>
        <DashboardBusinessRow
          salesTrendOption={page.salesTrendOption}
          salesPeriod={page.salesPeriod}
          onSalesPeriodChange={page.setSalesPeriod}
          todoList={page.todoList}
        />
      </section>
      <section className={styles.rowFlexSecondary}>
        <DashboardAnalysisRow hotBarOption={page.hotBarOption} categoryPieOption={page.categoryPieOption} />
      </section>
      <section className={styles.rowFlexOps}>
        <DashboardOpsRow items={page.opsOverview} />
      </section>
    </div>
  );
}
