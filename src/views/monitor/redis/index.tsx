import React from 'react';
import { Card, Spin } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { MonitorPageHeader } from '../shared/components';
import { useRedisMonitorPage } from './hooks';
import { RedisInfoCards, RedisMetricCharts, RedisDataTable } from './components';
import styles from '../shared/styles.module.css';

const RedisMonitorPage: React.FC = () => {
  const page = useRedisMonitorPage();

  if (!page.canView) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <MonitorPageHeader title="Redis 服务监控" loading={page.loading} onRefresh={page.loadData} />
      <Spin spinning={page.loading}>
        <RedisInfoCards data={page.data} />
        <RedisMetricCharts
          memoryChartConfig={page.memoryChartConfig}
          hitRateChartConfig={page.hitRateChartConfig}
          commandQpsChartConfig={page.commandQpsChartConfig}
        />
        <RedisDataTable data={page.data} />
      </Spin>
    </Card>
  );
};

export default RedisMonitorPage;
