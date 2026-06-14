import { Form, Input, InputNumber, Modal } from 'antd';
import type { FormInstance } from 'antd';

interface ProductFormModalProps {
  open: boolean;
  mode: 'add' | 'edit';
  form: FormInstance;
  confirmLoading?: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function ProductFormModal({
  open,
  mode,
  form,
  confirmLoading,
  onOk,
  onCancel,
}: ProductFormModalProps) {
  const isEdit = mode === 'edit';

  return (
    <Modal
      rootClassName="shop-elder-modal-root"
      title={isEdit ? '修改商品' : '新增商品'}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
      width={560}
      okText="保存"
      cancelText="取消"
      confirmLoading={confirmLoading}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="productName"
          label="商品名称"
          rules={[{ required: true, message: '请输入商品名称' }]}
        >
          <Input size="large" placeholder="请输入商品名称" maxLength={128} />
        </Form.Item>
        <Form.Item name="factory" label="厂家">
          <Input size="large" placeholder="请输入厂家" maxLength={128} />
        </Form.Item>
        <Form.Item name="factoryContact" label="厂家联系方式">
          <Input size="large" placeholder="请输入厂家联系方式" maxLength={64} />
        </Form.Item>
        <Form.Item
          name="stock"
          label={isEdit ? '当前库存' : '初始库存'}
          rules={[{ required: true, message: '请输入库存' }]}
        >
          <InputNumber
            size="large"
            min={0}
            precision={0}
            placeholder="请输入库存数量"
            style={{ width: '100%' }}
          />
        </Form.Item>
        <Form.Item
          name="costPrice"
          label="进货价"
          rules={[{ required: true, message: '请输入进货价' }]}
        >
          <InputNumber
            size="large"
            min={0}
            precision={2}
            prefix="¥"
            style={{ width: '100%' }}
          />
        </Form.Item>
        <Form.Item
          name="salePrice"
          label="售价"
          rules={[{ required: true, message: '请输入售价' }]}
        >
          <InputNumber
            size="large"
            min={0}
            precision={2}
            prefix="¥"
            style={{ width: '100%' }}
          />
        </Form.Item>
        <Form.Item name="remark" label="备注信息（最多512字）">
          <Input.TextArea placeholder="请输入备注" maxLength={512} rows={4} showCount />
        </Form.Item>
      </Form>
    </Modal>
  );
}
