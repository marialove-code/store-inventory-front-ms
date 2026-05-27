import { Form, Input, InputNumber, Modal, Select, Switch } from 'antd';
import type { FormInstance } from 'antd';

interface CategoryFormModalProps {
  title: string;
  open: boolean;
  form: FormInstance;
  parentOptions: { value: string; label: string }[];
  isEdit: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function CategoryFormModal({
  title,
  open,
  form,
  parentOptions,
  isEdit,
  onOk,
  onCancel,
}: CategoryFormModalProps) {
  return (
    <Modal
      title={title}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
      width={520}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item name="parentId" label="上级分类" rules={[{ required: true, message: '请选择上级分类' }]}>
          <Select placeholder="请选择上级分类" options={parentOptions} disabled={isEdit} />
        </Form.Item>
        <Form.Item
          name="categoryName"
          label="分类名称"
          rules={[{ required: true, message: '请输入分类名称' }]}
        >
          <Input placeholder="请输入分类名称" />
        </Form.Item>
        <Form.Item name="sort" label="排序" rules={[{ required: true, message: '请填写排序号' }]}>
          <InputNumber style={{ width: '100%' }} min={0} placeholder="值越小越靠前" />
        </Form.Item>
        <Form.Item name="remark" label="备注">
          <Input.TextArea rows={3} placeholder="请输入备注" />
        </Form.Item>
        <Form.Item name="status" label="状态" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
