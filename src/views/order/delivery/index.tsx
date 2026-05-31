import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useOrderDeliveryPage } from './hooks';
import { DeliverySearchBar, DeliveryTable, DeliveryFormModal, DeliveryDetailModal } from './components';
import styles from '../shared/styles.module.css';

const OrderDeliveryPage: React.FC = () => {
  const page = useOrderDeliveryPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <DeliverySearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />
      <DeliveryTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        canDelivery={page.canDelivery}
        canDeliveryRecord={page.canDeliveryRecord}
        onPageChange={page.handleTableChange}
        onOpenDelivery={page.handleOpenDelivery}
        onViewDetail={page.handleViewDetail}
      />
      <DeliveryFormModal
        open={page.deliveryModalOpen}
        deliveryRow={page.deliveryRow}
        form={page.deliveryForm}
        saveLoading={page.saveLoading}
        onOk={page.handleSaveDelivery}
        onCancel={() => page.setDeliveryModalOpen(false)}
      />
      <DeliveryDetailModal
        open={page.detailOpen}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default OrderDeliveryPage;
