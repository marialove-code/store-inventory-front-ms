import { Form, Input, InputNumber, Modal, Select, Switch } from 'antd';
import type { FormInstance } from 'antd';

const FormItem = Form.Item;

interface MenuFormModalProps {
  open: boolean;
  title: string;
  form: FormInstance;
  parentSelectOptions: { value: string; label: string }[];
  permTypeOptions: { value: string; label: string }[];
  onOk: () => void;
  onCancel: () => void;
}

export function MenuFormModal({
  open,
  title,
  form,
  parentSelectOptions,
  permTypeOptions,
  onOk,
  onCancel,
}: MenuFormModalProps) {
  return (
    <Modal
      title={title}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
      width={600}
    >
      <Form form={form} layout="vertical">
        <FormItem label="上级菜单" name="parentId" rules={[{ required: true, message: '请选择上级菜单' }]}>
          <Select placeholder="请选择上级菜单" options={parentSelectOptions} />
        </FormItem>
        <FormItem label="菜单名称" name="permName" rules={[{ required: true, message: '请输入菜单名称' }]}>
          <Input placeholder="请输入菜单名称" />
        </FormItem>
        <FormItem label="菜单类型" name="permType" rules={[{ required: true, message: '请选择菜单类型' }]}>
          <Select placeholder="请选择菜单类型" options={permTypeOptions} />
        </FormItem>
        <FormItem label="路由地址" name="path">
          <Input placeholder="请输入路由地址，例如：/system/menu" />
        </FormItem>
        <FormItem label="组件路径" name="component">
          <Input placeholder="请输入组件路径，例如：system/menu/index" />
        </FormItem>
        <FormItem label="权限标识" name="permCode">
          <Input placeholder="请输入权限标识，例如：system:menu:list" />
        </FormItem>
        <FormItem label="图标" name="icon">
          <Input placeholder="请输入组件图标，例如：MenuOutlined" />
        </FormItem>
        <FormItem label="排序" name="sort" rules={[{ required: true, message: '请填写排序号' }]}>
          <InputNumber style={{ width: '100%' }} min={0} placeholder="值越小越靠前" />
        </FormItem>
        <FormItem label="状态" name="status" valuePropName="checked">
          <Switch checkedChildren="正常" unCheckedChildren="禁用" />
        </FormItem>
      </Form>
    </Modal>
  );
}
