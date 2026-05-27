import React from 'react';
import { Card, Spin } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { MonitorPageHeader } from '../shared/components';
import { useServerMonitorPage } from './hooks';
import { ServerInfoCards, ServerJvmCharts, ServerSystemInfo } from './components';
import styles from '../shared/styles.module.css';

const ServerMonitorPage: React.FC = () => {
  const page = useServerMonitorPage();

  if (!page.canView) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <MonitorPageHeader title="Spring Boot 服务监控" loading={page.loading} onRefresh={page.loadData} />
      <Spin spinning={page.loading}>
        <ServerInfoCards data={page.data} />
        <ServerJvmCharts
          heapChartConfig={page.heapChartConfig}
          nonHeapChartConfig={page.nonHeapChartConfig}
          gcChartConfig={page.gcChartConfig}
        />
        <ServerSystemInfo data={page.data} />
      </Spin>
    </Card>
  );
};

export default ServerMonitorPage;
