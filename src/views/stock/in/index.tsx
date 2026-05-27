import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useStockInPage } from './hooks';
import {
  ReceiptSearchBar,
  ReceiptToolbar,
  ReceiptTable,
  ReceiptFormModal,
  ReceiptDetailModal,
} from './components';
import styles from '../shared/styles.module.css';

const StockInPage: React.FC = () => {
  const page = useStockInPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <ReceiptSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />
      <ReceiptToolbar canAdd={page.canAdd} onAdd={page.handleAdd} />
      <ReceiptTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        canDetail={page.canDetail}
        onPageChange={page.handleTableChange}
        onViewDetail={page.handleViewDetail}
      />
      <ReceiptFormModal
        open={page.modalVisible}
        form={page.form}
        saveLoading={page.saveLoading}
        goodsOptions={page.goodsOptions}
        onOk={page.handleSave}
        onCancel={() => page.setModalVisible(false)}
      />
      <ReceiptDetailModal
        open={page.detailOpen}
        loading={page.detailLoading}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default StockInPage;
