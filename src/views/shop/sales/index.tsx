import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { SalesForm } from './components';
import { useSalesPage } from './hooks';
import styles from '../shared/styles.module.css';

const ShopSalesPage: React.FC = () => {
  const vm = useSalesPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <SalesForm
        form={vm.form}
        options={vm.options}
        loadingOptions={vm.loadingOptions}
        submitting={vm.submitting}
        selectedProduct={vm.selectedProduct}
        totalAmount={vm.totalAmount}
        profit={vm.profit}
        onSubmit={vm.handleSubmit}
        onReset={vm.handleReset}
      />
    </Card>
  );
};

export default ShopSalesPage;
