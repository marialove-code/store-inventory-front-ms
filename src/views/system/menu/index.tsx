import React from 'react';
import { Card } from 'antd';
import { NoPermissionPage } from '@/components/common';
import { MenuToolbar, MenuTable, MenuFormModal } from './components';
import { useMenuPage } from './hooks';
import styles from './styles.module.css';

const MenuManagementPage: React.FC = () => {
  const vm = useMenuPage();

  if (!vm.canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} className={styles.pageCard}>
      <MenuToolbar
        keyword={vm.searchParams.keyword}
        canAdd={vm.canAdd}
        onKeywordChange={(keyword) => vm.setSearchParams({ keyword })}
        onSearch={vm.handleSearch}
        onReset={vm.handleReset}
        onAdd={vm.handleAdd}
      />
      <MenuTable
        treeData={vm.treeData}
        loading={vm.loading}
        statusLoadingId={vm.statusLoadingId}
        expandedRowKeys={vm.expandedRowKeys}
        canEdit={vm.canEdit}
        canDelete={vm.canDelete}
        canChangeStatus={vm.canChangeStatus}
        onExpandedRowsChange={vm.setExpandedRowKeys}
        onEdit={vm.handleEdit}
        onDelete={vm.handleDelete}
        onStatusChange={vm.handleStatusChange}
      />
      <MenuFormModal
        open={vm.modalVisible}
        title={vm.modalTitle}
        form={vm.form}
        parentSelectOptions={vm.parentSelectOptions}
        permTypeOptions={vm.permTypeOptions}
        onOk={vm.handleSaveMenu}
        onCancel={() => vm.setModalVisible(false)}
      />
    </Card>
  );
};

export default MenuManagementPage;
