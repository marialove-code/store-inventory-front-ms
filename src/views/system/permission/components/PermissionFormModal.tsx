import { Form, Input, Modal, Select, Switch, TreeSelect } from 'antd';
import type { FormInstance } from 'antd';
import type { PermissionTreeNode } from '../types';

const { Option } = Select;

interface PermissionFormModalProps {
  open: boolean;
  isEdit: boolean;
  form: FormInstance;
  permTreeData: PermissionTreeNode[];
  treeLoading: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function PermissionFormModal({
  open,
  isEdit,
  form,
  permTreeData,
  treeLoading,
  onOk,
  onCancel,
}: PermissionFormModalProps) {
  return (
    <Modal
      title={isEdit ? '编辑权限' : '新增权限'}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
      width={600}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="parentId"
          label="上级权限"
          rules={[{ required: true, message: '请选择上级权限' }]}
        >
          <TreeSelect
            treeData={permTreeData}
            placeholder="顶级菜单请选择 0 (无上级)"
            allowClear
            showSearch
            treeDefaultExpandAll
            loading={treeLoading}
          />
        </Form.Item>
        <Form.Item
          name="permName"
          label="权限名称"
          rules={[{ required: true, message: '请输入权限名称' }]}
        >
          <Input placeholder="请输入权限名称" />
        </Form.Item>
        <Form.Item
          name="permType"
          label="权限类型"
          rules={[{ required: true, message: '请选择权限类型' }]}
        >
          <Select placeholder="请选择权限类型">
            <Option value="M">目录</Option>
            <Option value="C">菜单</Option>
            <Option value="F">按钮</Option>
          </Select>
        </Form.Item>
        <Form.Item name="path" label="路由地址">
          <Input placeholder="例如：/system/user" />
        </Form.Item>
        <Form.Item name="component" label="组件路径">
          <Input placeholder="例如：system/user/index" />
        </Form.Item>
        <Form.Item name="permCode" label="权限标识">
          <Input placeholder="例如：system:user:list" />
        </Form.Item>
        <Form.Item name="icon" label="菜单图标">
          <Input placeholder="例如：user" />
        </Form.Item>
        <Form.Item name="sort" label="排序" rules={[{ required: true, message: '请输入排序' }]}>
          <Input type="number" placeholder="数字越小越靠前" />
        </Form.Item>
        <Form.Item name="status" label="状态" valuePropName="checked">
          <Switch checkedChildren="正常" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
