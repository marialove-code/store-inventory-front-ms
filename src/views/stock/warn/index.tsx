import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useStockWarnPage } from './hooks';
import { WarnSearchBar, WarnTable, WarnThresholdModal, WarnDetailModal } from './components';
import { AiReplenishPanel } from './components/ai';
import styles from '../shared/styles.module.css';

const StockWarnPage: React.FC = () => {
  const page = useStockWarnPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <AiReplenishPanel />
      <WarnSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />
      <WarnTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        canEdit={page.canEdit}
        canReceipt={page.canReceipt}
        canDetail={page.canDetail}
        onPageChange={page.handleTableChange}
        onEditThreshold={page.handleEditThreshold}
        onGoReceipt={page.handleGoReceipt}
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
      <WarnDetailModal
        open={page.detailOpen}
        loading={page.detailLoading}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default StockWarnPage;
