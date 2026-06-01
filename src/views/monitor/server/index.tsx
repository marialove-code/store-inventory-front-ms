import React from 'react';
import { Spin } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { MonitorPageHeader } from '../shared/components';
import { MONITOR_PAGE_DESCRIPTIONS } from '../shared/constants';
import { useServerMonitorPage } from './hooks';
import { ServerInfoCards, ServerJvmCharts, ServerSystemInfo } from './components';
import styles from '../shared/styles.module.css';

const ServerMonitorPage: React.FC = () => {
  const page = useServerMonitorPage();

  if (!page.canView) {
    return <NoPermissionPage />;
  }

  return (
    <div className={`${styles.pageRoot} ${styles.pageRootServer}`}>
      <MonitorPageHeader
        description={MONITOR_PAGE_DESCRIPTIONS.server}
        loading={page.loading}
        onRefresh={page.loadData}
      />
      <Spin spinning={page.loading} wrapperClassName={styles.pageSpin}>
        <section className={styles.rowStats}>
          <ServerInfoCards data={page.data} />
        </section>
        <section className={styles.rowFlexPrimary}>
          <ServerJvmCharts
            heapChartOption={page.heapChartOption}
            nonHeapChartOption={page.nonHeapChartOption}
            gcChartOption={page.gcChartOption}
          />
        </section>
        <section className={styles.rowFlexOps}>
          <ServerSystemInfo data={page.data} />
        </section>
      </Spin>
    </div>
  );
};

export default ServerMonitorPage;
