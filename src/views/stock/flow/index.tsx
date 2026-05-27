import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useStockFlowPage } from './hooks';
import { FlowSearchBar, FlowToolbar, FlowTable, FlowDetailModal } from './components';
import styles from '../shared/styles.module.css';

const StockFlowPage: React.FC = () => {
  const page = useStockFlowPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <FlowSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />
      <FlowToolbar canExport={page.canExport} exportLoading={page.exportLoading} onExport={page.handleExport} />
      <FlowTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        canDetail={page.canDetail}
        onPageChange={page.handleTableChange}
        onViewDetail={page.handleViewDetail}
      />
      <FlowDetailModal
        open={page.detailOpen}
        loading={page.detailLoading}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default StockFlowPage;
