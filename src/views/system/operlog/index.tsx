import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import {
  OperLogDetailModal,
  OperLogSearchBar,
  OperLogTable,
  OperLogToolbar,
} from './components';
import { useOperLogPage } from './hooks';
import styles from './styles.module.css';

/** 系统管理 - 操作日志 */
const OperLogPage: React.FC = () => {
  const page = useOperLogPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <OperLogSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />

      <OperLogToolbar
        exportLoading={page.exportLoading}
        canExport={page.canExport}
        onExport={page.handleExport}
        onRefresh={page.handleRefresh}
      />

      <OperLogTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        onTableChange={page.handleTableChange}
        onViewDetail={page.handleViewDetail}
      />

      <OperLogDetailModal
        open={page.detailOpen}
        record={page.detailRecord}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default OperLogPage;
