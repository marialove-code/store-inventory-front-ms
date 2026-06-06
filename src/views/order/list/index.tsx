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
  RefundApplyModal,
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
        canReceive={page.canReceive}
        canRefund={page.canRefund}
        canPayRecord={page.canPayRecord}
        canCancelRecord={page.canCancelRecord}
        canReceiveRecord={page.canReceiveRecord}
        canRefundRecord={page.canRefundRecord}
        onPageChange={page.handleTableChange}
        onConfirmPay={page.handleConfirmPay}
        onCancel={page.handleCancel}
        onConfirmReceive={page.handleConfirmReceive}
        onApplyRefund={page.handleApplyRefund}
        onViewDetail={page.handleViewDetail}
      />
      <OrderFormModal
        open={page.modalVisible}
        form={page.form}
        saveLoading={page.saveLoading}
        goodsOptions={page.goodsOptions}
        onGoodsChange={page.handleGoodsChange}
        onBuyQtyChange={page.handleBuyQtyChange}
        onOk={page.handleSave}
        onCancel={() => page.setModalVisible(false)}
      />
      <OrderDetailModal
        open={page.detailOpen}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
      <RefundApplyModal
        open={page.refundModalOpen}
        order={page.refundingRow}
        form={page.refundForm}
        saveLoading={page.refundSaveLoading}
        onOk={page.handleSaveRefund}
        onCancel={() => page.setRefundModalOpen(false)}
      />
    </Card>
  );
};

export default OrderListPage;
