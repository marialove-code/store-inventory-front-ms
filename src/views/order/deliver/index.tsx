import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useOrderDeliverPage } from './hooks';
import { DeliverSearchBar, DeliverTable, DeliverFormModal, DeliverDetailModal } from './components';
import styles from '../shared/styles.module.css';

const OrderDeliverPage: React.FC = () => {
  const page = useOrderDeliverPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <DeliverSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />
      <DeliverTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        canDeliver={page.canDeliver}
        canDetail={page.canDetail}
        canDeliverRecord={page.canDeliverRecord}
        onPageChange={page.handleTableChange}
        onDeliver={page.handleDeliver}
        onViewDetail={page.handleViewDetail}
      />
      <DeliverFormModal
        open={page.deliverModalOpen}
        deliveringRow={page.deliveringRow}
        form={page.deliverForm}
        saveLoading={page.saveLoading}
        onOk={page.handleSaveDeliver}
        onCancel={() => page.setDeliverModalOpen(false)}
      />
      <DeliverDetailModal
        open={page.detailOpen}
        loading={page.detailLoading}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default OrderDeliverPage;
