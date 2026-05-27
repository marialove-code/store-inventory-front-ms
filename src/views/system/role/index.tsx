import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { RoleToolbar, RoleTable, RoleFormModal, RolePermModal } from './components';
import { useRolePage } from './hooks';
import styles from './styles.module.css';

const RoleManagementPage: React.FC = () => {
  const vm = useRolePage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <RoleToolbar
        keyword={vm.searchParams.keyword}
        selectedCount={vm.selectedRowKeys.length}
        canAdd={vm.canAdd}
        canBatchDelete={vm.canBatchDelete}
        batchDeleteDisabled={vm.isBatchDeleteDisabled}
        onKeywordChange={(keyword) => vm.setSearchParams({ keyword })}
        onSearch={vm.handleSearch}
        onReset={vm.handleReset}
        onAdd={vm.handleAdd}
        onBatchDelete={vm.handleBatchDelete}
      />
      <RoleTable
        roles={vm.roles}
        loading={vm.loading}
        pagination={vm.pagination}
        selectedRowKeys={vm.selectedRowKeys}
        statusLoadingId={vm.statusLoadingId}
        canEdit={vm.canEdit}
        canDelete={vm.canDelete}
        canChangeStatus={vm.canChangeStatus}
        canAssignPerm={vm.canAssignPerm}
        isLoginSuperAdmin={vm.isLoginSuperAdmin}
        isRowDisabled={vm.isRowDisabled}
        onSelectionChange={vm.setSelectedRowKeys}
        onPageChange={vm.loadRoles}
        onEdit={vm.handleEdit}
        onDelete={vm.handleDelete}
        onStatusChange={vm.handleStatusChange}
        onOpenPermModal={vm.handleOpenPermModal}
      />
      <RoleFormModal
        open={vm.modalVisible}
        isEdit={!!vm.editingRole}
        form={vm.form}
        onOk={vm.handleSave}
        onCancel={() => vm.setModalVisible(false)}
      />
      <RolePermModal
        open={vm.permModalVisible}
        loading={vm.permLoading}
        permissionTree={vm.permissionTree}
        checkedPermIds={vm.checkedPermIds}
        expandedKeys={vm.expandedKeys}
        onExpand={vm.setExpandedKeys}
        onCheck={(checked, halfChecked) => {
          vm.setCheckedPermIds(checked);
          vm.setSubmitPermIds([...new Set([...checked, ...halfChecked])]);
        }}
        onOk={vm.handleSavePerm}
        onCancel={vm.handleClosePermModal}
      />
    </Card>
  );
};

export default RoleManagementPage;
