import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { useOrderRefundPage } from './hooks';
import { RefundSearchBar, RefundTable, RefundAuditModal, RefundDetailModal } from './components';
import styles from '../shared/styles.module.css';

const OrderRefundPage: React.FC = () => {
  const page = useOrderRefundPage();

  if (!page.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <RefundSearchBar
        searchParams={page.searchParams}
        setSearchParams={page.setSearchParams}
        onSearch={page.handleSearch}
        onReset={page.handleReset}
      />
      <RefundTable
        list={page.list}
        loading={page.loading}
        pagination={page.pagination}
        canApprove={page.canApprove}
        canReject={page.canReject}
        canDetail={page.canDetail}
        canAuditRecord={page.canAuditRecord}
        onPageChange={page.handleTableChange}
        onAudit={page.openAudit}
        onViewDetail={page.handleViewDetail}
      />
      <RefundAuditModal
        open={page.auditModalOpen}
        action={page.auditAction}
        auditingRow={page.auditingRow}
        form={page.auditForm}
        saveLoading={page.saveLoading}
        onOk={page.handleSaveAudit}
        onCancel={() => page.setAuditModalOpen(false)}
      />
      <RefundDetailModal
        open={page.detailOpen}
        loading={page.detailLoading}
        data={page.detailData}
        onClose={() => page.setDetailOpen(false)}
      />
    </Card>
  );
};

export default OrderRefundPage;
