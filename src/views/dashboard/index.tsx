import { Typography } from 'antd';
import { DashboardStatCards } from './components/DashboardStatCards';
import { DashboardCharts } from './components/DashboardCharts';
import { useDashboardPage } from './hooks/useDashboardPage';
import styles from './styles.module.css';

const { Title } = Typography;

/**
 * 数据看板首页：统计卡 + 折线/饼/柱图 + 待办列表（纯展示）
 */
export default function DashboardPage() {
  const { lineConfig, pieConfig, columnConfig, todoList } = useDashboardPage();

  return (
    <div className={styles.pageRoot}>
      <Title level={4} className={`saas-page-header ${styles.pageTitle}`}>
        数据看板
      </Title>

      <DashboardStatCards />

      <DashboardCharts
        lineConfig={lineConfig}
        pieConfig={pieConfig}
        columnConfig={columnConfig}
        todoList={todoList}
      />
    </div>
  );
}
