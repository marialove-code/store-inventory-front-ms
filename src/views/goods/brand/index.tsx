import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { BrandToolbar, BrandTable, BrandFormModal } from './components';
import { useBrandPage } from './hooks';
import styles from './styles.module.css';

const ProductBrandPage: React.FC = () => {
  const vm = useBrandPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <BrandToolbar
        keyword={vm.searchParams.keyword}
        selectedCount={vm.selectedRowKeys.length}
        canAdd={vm.canAdd}
        canBatchDelete={vm.canBatchDelete}
        onKeywordChange={(keyword) => vm.setSearchParams({ keyword })}
        onSearch={vm.handleSearch}
        onReset={vm.handleReset}
        onAdd={vm.handleAdd}
        onBatchDelete={vm.handleBatchDelete}
      />
      <BrandTable
        brands={vm.brands}
        loading={vm.loading}
        pagination={vm.pagination}
        selectedRowKeys={vm.selectedRowKeys}
        statusLoadingId={vm.statusLoadingId}
        canEdit={vm.canEdit}
        canDelete={vm.canDelete}
        canChangeStatus={vm.canChangeStatus}
        onSelectionChange={vm.setSelectedRowKeys}
        onPageChange={vm.loadBrands}
        onEdit={vm.handleEdit}
        onDelete={vm.handleDelete}
        onStatusChange={vm.handleStatusChange}
      />
      <BrandFormModal
        open={vm.modalVisible}
        isEdit={!!vm.editingBrand}
        form={vm.form}
        logoUrl={vm.logoUrl}
        onOk={vm.handleSave}
        onCancel={() => vm.setModalVisible(false)}
        beforeLogoUpload={vm.beforeLogoUpload}
        customLogoUpload={vm.customLogoUpload}
      />
    </Card>
  );
};

export default ProductBrandPage;
