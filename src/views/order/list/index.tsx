import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useOrderListPage } from './hooks';
import {
  OrderSearchBar,
  OrderToolbar,
  OrderTable,
  OrderFormModal,
  OrderDetailModal,
} from './components';
import styles from '../shared/styles.module.css';

const OrderListPage: React.FC = () => {
  const page = useOrderListPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <OrderSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />
      <OrderToolbar canAdd={page.canAdd} onAdd={page.handleAdd} />
      <OrderTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        canPay={page.canPay}
        canCancel={page.canCancel}
        canDetail={page.canDetail}
        canPayRecord={page.canPayRecord}
        canCancelRecord={page.canCancelRecord}
        onPageChange={page.handleTableChange}
        onConfirmPay={page.handleConfirmPay}
        onCancel={page.handleCancel}
        onViewDetail={page.handleViewDetail}
      />
      <OrderFormModal
        open={page.modalVisible}
        form={page.form}
        saveLoading={page.saveLoading}
        goodsOptions={page.goodsOptions}
        onGoodsChange={page.handleGoodsChange}
        onOk={page.handleSave}
        onCancel={() => page.setModalVisible(false)}
      />
      <OrderDetailModal
        open={page.detailOpen}
        loading={page.detailLoading}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default OrderListPage;
