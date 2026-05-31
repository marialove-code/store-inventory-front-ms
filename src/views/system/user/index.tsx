import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { UserToolbar, UserTable, UserFormModal, UserRoleModal } from './components';
import { useUserPage } from './hooks';
import styles from './styles.module.css';

const UserManagementPage: React.FC = () => {
  const vm = useUserPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <UserToolbar
        keyword={vm.searchParams.keyword}
        selectedCount={vm.selectedRowKeys.length}
        canBatchDelete={vm.canBatchDelete}
        onKeywordChange={(keyword) => vm.setSearchParams({ keyword })}
        onSearch={vm.handleSearch}
        onReset={vm.handleReset}
        onBatchDelete={vm.handleBatchDelete}
      />
      <UserTable
        users={vm.users}
        loading={vm.loading}
        pagination={vm.pagination}
        selectedRowKeys={vm.selectedRowKeys}
        canEdit={vm.canEdit}
        canDelete={vm.canDelete}
        canAssign={vm.canAssign}
        canResetPwd={vm.canResetPwd}
        canChangeStatus={vm.canChangeStatus}
        onSelectionChange={vm.setSelectedRowKeys}
        onPageChange={vm.loadUsers}
        onEdit={vm.handleEdit}
        onDelete={vm.handleDelete}
        onResetPwd={vm.handleResetPwd}
        onOpenRoleModal={vm.handleOpenRoleModal}
        onStatusChange={vm.handleStatusChange}
      />
      <UserFormModal
        open={vm.editModalVisible}
        form={vm.editForm}
        saveLoading={vm.saveLoading}
        onOk={vm.handleSaveEdit}
        onCancel={() => vm.setEditModalVisible(false)}
      />
      <UserRoleModal
        open={vm.roleModalVisible}
        loading={vm.roleLoading}
        allRoles={vm.allRoles}
        checkedRoleIds={vm.checkedRoleIds}
        onCheckedChange={vm.setCheckedRoleIds}
        onOk={vm.handleSaveUserRole}
        onCancel={() => vm.setRoleModalVisible(false)}
      />
    </Card>
  );
};

export default UserManagementPage;
