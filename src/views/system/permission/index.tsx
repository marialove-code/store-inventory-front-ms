import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { PermissionToolbar, PermissionTable, PermissionFormModal } from './components';
import { usePermissionPage } from './hooks';
import styles from './styles.module.css';

const PermissionManagementPage: React.FC = () => {
  const vm = usePermissionPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <PermissionToolbar
        keyword={vm.searchParams.keyword}
        permType={vm.searchParams.permType}
        status={vm.searchParams.status}
        canAdd={vm.canAdd}
        onKeywordChange={(keyword) => vm.setSearchParams({ ...vm.searchParams, keyword })}
        onPermTypeChange={(permType) => vm.setSearchParams({ ...vm.searchParams, permType })}
        onStatusChange={(status) => vm.setSearchParams({ ...vm.searchParams, status })}
        onSearch={vm.handleSearch}
        onReset={vm.handleReset}
        onAdd={vm.handleAdd}
      />
      <PermissionTable
        permissions={vm.permissions}
        loading={vm.loading}
        pagination={vm.pagination}
        statusLoadingId={vm.statusLoadingId}
        canEdit={vm.canEdit}
        canDelete={vm.canDelete}
        canChangeStatus={vm.canChangeStatus}
        onPageChange={vm.loadPermissions}
        onEdit={vm.handleEdit}
        onDelete={vm.handleDelete}
        onStatusChange={vm.handleStatusChange}
      />
      <PermissionFormModal
        open={vm.modalVisible}
        isEdit={!!vm.editingPerm}
        form={vm.form}
        permTreeData={vm.permTreeData}
        treeLoading={vm.treeLoading}
        onOk={vm.handleSave}
        onCancel={() => vm.setModalVisible(false)}
      />
    </Card>
  );
};

export default PermissionManagementPage;
