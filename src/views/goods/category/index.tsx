import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { CategoryToolbar, CategoryTable, CategoryFormModal } from './components';
import { useCategoryPage } from './hooks';
import styles from './styles.module.css';

const ProductCategoryPage: React.FC = () => {
  const vm = useCategoryPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <CategoryToolbar
        keyword={vm.searchParams.keyword}
        selectedCount={vm.selectedRowKeys.length}
        canAdd={vm.canAdd}
        canBatchDelete={vm.canBatchDelete}
        canBatchStatus={vm.canBatchStatus}
        onKeywordChange={(keyword) => vm.setSearchParams({ keyword })}
        onSearch={vm.handleSearch}
        onReset={vm.handleReset}
        onAdd={() => vm.handleAdd('0')}
        onBatchDelete={vm.handleBatchDelete}
        onBatchEnable={() => vm.handleBatchStatus(1)}
        onBatchDisable={() => vm.handleBatchStatus(0)}
      />
      <CategoryTable
        treeData={vm.treeData}
        loading={vm.loading}
        expandedRowKeys={vm.expandedRowKeys}
        selectedRowKeys={vm.selectedRowKeys}
        statusLoadingId={vm.statusLoadingId}
        canAdd={vm.canAdd}
        canEdit={vm.canEdit}
        canDelete={vm.canDelete}
        canChangeStatus={vm.canChangeStatus}
        onExpandedChange={vm.setExpandedRowKeys}
        onSelectionChange={vm.setSelectedRowKeys}
        onAddChild={vm.handleAdd}
        onEdit={vm.handleEdit}
        onDelete={vm.handleDelete}
        onStatusChange={vm.handleStatusChange}
      />
      <CategoryFormModal
        title={vm.modalTitle}
        open={vm.modalVisible}
        form={vm.form}
        parentOptions={vm.parentOptions}
        isEdit={!!vm.editingCategory}
        onOk={vm.handleSave}
        onCancel={() => vm.setModalVisible(false)}
      />
    </Card>
  );
};

export default ProductCategoryPage;
