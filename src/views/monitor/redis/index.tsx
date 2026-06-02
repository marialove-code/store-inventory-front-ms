import React from 'react';
import { Spin } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { MonitorPageHeader } from '../shared/components';
import { MONITOR_PAGE_DESCRIPTIONS } from '../shared/constants';
import { useRedisMonitorPage } from './hooks';
import { RedisInfoCards, RedisMetricCharts, RedisDataTable } from './components';
import styles from '../shared/styles.module.css';

const RedisMonitorPage: React.FC = () => {
  const page = useRedisMonitorPage();

  if (!page.canView) {
    return <NoPermissionPage />;
  }

  return (
    <div className={`${styles.pageRoot} ${styles.pageRootRedis}`}>
      <MonitorPageHeader
        description={MONITOR_PAGE_DESCRIPTIONS.redis}
        loading={page.loading}
        onRefresh={page.loadData}
      />
      <Spin spinning={page.loading} wrapperClassName={styles.pageSpin}>
        <section className={styles.rowStats}>
          <RedisInfoCards data={page.data} />
        </section>
        <section className={styles.rowFlexPrimary}>
          <RedisMetricCharts
            memoryChartOption={page.memoryChartOption}
            hitRateChartOption={page.hitRateChartOption}
            commandQpsChartOption={page.commandQpsChartOption}
          />
        </section>
        <section className={styles.rowFlexSecondary}>
          <RedisDataTable
            data={page.data}
            bigKeyList={page.bigKeyList}
            bigKeyLoading={page.bigKeyLoading}
            bigKeyPagination={page.bigKeyPagination}
            onBigKeyPageChange={page.handleBigKeyPageChange}
          />
        </section>
      </Spin>
    </div>
  );
};

export default RedisMonitorPage;
