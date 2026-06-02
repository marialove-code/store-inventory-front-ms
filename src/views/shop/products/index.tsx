import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { ProductToolbar, ProductTable, ProductFormModal } from './components';
import { useProductPage } from './hooks';
import styles from '../shared/styles.module.css';

const ShopProductPage: React.FC = () => {
  const vm = useProductPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <ProductToolbar
        searchParams={vm.searchParams}
        onSearchParamsChange={vm.setSearchParams}
        onSearch={vm.handleSearch}
        onReset={vm.handleReset}
        onAdd={vm.handleAdd}
      />
      <ProductTable
        products={vm.products}
        loading={vm.loading}
        pagination={vm.pagination}
        onPageChange={vm.loadProducts}
        onEditPrice={vm.handleEditPrice}
      />
      <ProductFormModal
        open={vm.modalVisible}
        mode={vm.modalMode}
        editingProduct={vm.editingProduct}
        form={vm.form}
        onOk={vm.handleSave}
        onCancel={() => vm.setModalVisible(false)}
      />
    </Card>
  );
};

export default ShopProductPage;
