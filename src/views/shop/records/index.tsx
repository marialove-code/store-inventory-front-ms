import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { RecordSearchBar, RecordTable } from './components';
import { useRecordPage } from './hooks';
import styles from '../shared/styles.module.css';

const ShopRecordPage: React.FC = () => {
  const vm = useRecordPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <RecordSearchBar
        searchParams={vm.searchParams}
        onSearchParamsChange={vm.setSearchParams}
        onSearch={vm.handleSearch}
        onReset={vm.handleReset}
      />
      <RecordTable
        records={vm.records}
        loading={vm.loading}
        pagination={vm.pagination}
        onPageChange={vm.loadRecords}
      />
    </Card>
  );
};

export default ShopRecordPage;
