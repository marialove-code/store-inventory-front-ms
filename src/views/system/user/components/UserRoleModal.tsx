import { Checkbox, Modal, Spin } from 'antd';
import type { Role } from '../types';

interface UserRoleModalProps {
  open: boolean;
  loading: boolean;
  allRoles: Role[];
  checkedRoleIds: React.Key[];
  onCheckedChange: (values: React.Key[]) => void;
  onOk: () => void;
  onCancel: () => void;
}

export function UserRoleModal({
  open,
  loading,
  allRoles,
  checkedRoleIds,
  onCheckedChange,
  onOk,
  onCancel,
}: UserRoleModalProps) {
  return (
    <Modal
      title="分配角色"
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
      width={400}
    >
      <Spin spinning={loading}>
        <Checkbox.Group
          value={checkedRoleIds}
          onChange={(values) => onCheckedChange(values)}
          style={{ width: '100%' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {allRoles.map((role) => (
              <Checkbox key={role.id} value={role.id}>
                {role.roleName}
              </Checkbox>
            ))}
          </div>
        </Checkbox.Group>
      </Spin>
    </Modal>
  );
}
