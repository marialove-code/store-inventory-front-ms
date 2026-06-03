import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import {
  LoginLogDetailModal,
  LoginLogSearchBar,
  LoginLogTable,
  LoginLogToolbar,
} from './components';
import { useLoginLogPage } from './hooks';
import styles from './styles.module.css';

/** 系统管理 - 登录日志 */
const LoginLogPage: React.FC = () => {
  const page = useLoginLogPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <LoginLogSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />

      <LoginLogToolbar
        exportLoading={page.exportLoading}
        canExport={page.canExport}
        canClear={page.canClear}
        onExport={page.handleExport}
        onClear={page.handleClear}
        onRefresh={page.handleRefresh}
      />

      <LoginLogTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        onTableChange={page.handleTableChange}
        onViewDetail={page.handleViewDetail}
      />

      <LoginLogDetailModal
        open={page.detailOpen}
        record={page.detailRecord}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default LoginLogPage;
