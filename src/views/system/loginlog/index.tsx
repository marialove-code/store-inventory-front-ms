import React from 'react';
import { Card } from 'antd';
import {
  LoginLogDetailModal,
  LoginLogSearchBar,
  LoginLogTable,
  LoginLogToolbar,
} from './components';
import { useLoginLogPage } from './hooks';
import styles from './styles.module.css';

/** 系统管理 - 登录日志（全局用户，mock 数据） */
const LoginLogPage: React.FC = () => {
  const page = useLoginLogPage();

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
        onExport={page.handleExport}
        onClear={page.handleClear}
        onRefresh={page.handleRefresh}
      />

      <LoginLogTable
        list={page.pageList}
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
