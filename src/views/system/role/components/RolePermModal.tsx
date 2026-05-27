import { Modal, Spin, Tree } from 'antd';
import type { PermissionTreeNode } from '../types';

interface RolePermModalProps {
  open: boolean;
  loading: boolean;
  permissionTree: PermissionTreeNode[];
  checkedPermIds: React.Key[];
  expandedKeys: React.Key[];
  onExpand: (keys: React.Key[]) => void;
  onCheck: (checkedKeys: React.Key[], halfCheckedKeys: React.Key[]) => void;
  onOk: () => void;
  onCancel: () => void;
}

export function RolePermModal({
  open,
  loading,
  permissionTree,
  checkedPermIds,
  expandedKeys,
  onExpand,
  onCheck,
  onOk,
  onCancel,
}: RolePermModalProps) {
  return (
    <Modal
      title="分配权限"
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      width={500}
      maskClosable={false}
    >
      <Spin spinning={loading}>
        <Tree
          checkable
          expandedKeys={expandedKeys}
          onExpand={(keys) => onExpand(keys)}
          treeData={permissionTree}
          checkedKeys={checkedPermIds}
          onCheck={(checkedKeys, info) => {
            const checked = Array.isArray(checkedKeys) ? checkedKeys : checkedKeys.checked;
            const halfChecked = (info.halfCheckedKeys || []) as React.Key[];
            onCheck(checked, halfChecked);
          }}
        />
      </Spin>
    </Modal>
  );
}
