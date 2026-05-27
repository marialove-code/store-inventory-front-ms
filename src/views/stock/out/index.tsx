import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useStockOutPage } from './hooks';
import {
  OutboundSearchBar,
  OutboundToolbar,
  OutboundTable,
  OutboundFormModal,
  OutboundDetailModal,
} from './components';
import styles from '../shared/styles.module.css';

const StockOutPage: React.FC = () => {
  const page = useStockOutPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <OutboundSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />
      <OutboundToolbar canAdd={page.canAdd} onAdd={page.handleAdd} />
      <OutboundTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        canDetail={page.canDetail}
        onPageChange={page.handleTableChange}
        onViewDetail={page.handleViewDetail}
      />
      <OutboundFormModal
        open={page.modalVisible}
        form={page.form}
        saveLoading={page.saveLoading}
        goodsOptions={page.goodsOptions}
        onOk={page.handleSave}
        onCancel={() => page.setModalVisible(false)}
      />
      <OutboundDetailModal
        open={page.detailOpen}
        loading={page.detailLoading}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default StockOutPage;
