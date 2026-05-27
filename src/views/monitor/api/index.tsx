import React from 'react';
import { Card, Spin } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { MonitorPageHeader } from '../shared/components';
import { useApiMonitorPage } from './hooks';
import { ApiSearchBar, ApiSummaryCards, ApiTrendChart, ApiPerfTable, ApiDetailModal } from './components';
import styles from '../shared/styles.module.css';

const ApiMonitorPage: React.FC = () => {
  const page = useApiMonitorPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <MonitorPageHeader title="接口调用监控" loading={page.loading} onRefresh={() => page.loadData()} />
      <ApiSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />
      <Spin spinning={page.loading}>
        <ApiSummaryCards summary={page.data.summary} />
        <ApiTrendChart trendChartConfig={page.trendChartConfig} />
        <ApiPerfTable list={page.data.apiList} loading={page.loading} onViewDetail={page.handleViewDetail} />
      </Spin>
      <ApiDetailModal
        open={page.detailOpen}
        record={page.detailRecord}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default ApiMonitorPage;
