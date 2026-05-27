import React from 'react';
import { Card } from 'antd';
import {
  OperLogDetailModal,
  OperLogSearchBar,
  OperLogTable,
  OperLogToolbar,
} from './components';
import { useOperLogPage } from './hooks';
import styles from './styles.module.css';

/** 系统管理 - 操作日志（全局审计，mock 数据） */
const OperLogPage: React.FC = () => {
  const page = useOperLogPage();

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
        onExport={page.handleExport}
        onRefresh={page.handleRefresh}
      />

      <OperLogTable
        list={page.pageList}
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
