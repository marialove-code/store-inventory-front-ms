import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useStockListPage } from './hooks';
import { StockListSearchBar, StockListTable, WarnThresholdModal, StockDetailModal } from './components';
import styles from '../shared/styles.module.css';

const StockListPage: React.FC = () => {
  const page = useStockListPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <StockListSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />

      <StockListTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        canEdit={page.canEdit}
        canDetail={page.canDetail}
        onPageChange={page.handleTableChange}
        onEditThreshold={page.handleEditThreshold}
        onViewDetail={page.handleViewDetail}
      />

      <WarnThresholdModal
        open={page.thresholdModalOpen}
        editingRow={page.editingRow}
        form={page.thresholdForm}
        saveLoading={page.saveLoading}
        onOk={page.handleSaveThreshold}
        onCancel={() => page.setThresholdModalOpen(false)}
      />

      <StockDetailModal
        open={page.detailOpen}
        loading={page.detailLoading}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default StockListPage;
