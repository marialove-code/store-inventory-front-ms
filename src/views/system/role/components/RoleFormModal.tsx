import { Form, Input, Modal, Switch } from 'antd';
import type { FormInstance } from 'antd';

interface RoleFormModalProps {
  open: boolean;
  isEdit: boolean;
  form: FormInstance;
  onOk: () => void;
  onCancel: () => void;
}

export function RoleFormModal({ open, isEdit, form, onOk, onCancel }: RoleFormModalProps) {
  return (
    <Modal
      title={isEdit ? '编辑角色' : '新增角色'}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="roleName"
          label="角色名称"
          rules={[{ required: true, message: '请输入角色名称' }]}
        >
          <Input placeholder="请输入角色名称" />
        </Form.Item>
        <Form.Item
          name="roleCode"
          label="角色编码"
          rules={[{ required: true, message: '请输入角色编码' }]}
        >
          <Input placeholder="例如：admin" disabled={isEdit} />
        </Form.Item>
        <Form.Item name="status" label="状态" valuePropName="checked">
          <Switch checkedChildren="正常" unCheckedChildren="禁用" />
        </Form.Item>
        <Form.Item name="remark" label="备注">
          <Input.TextArea rows={3} placeholder="请输入备注" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
