import { Form, Input, InputNumber, Modal } from 'antd';
import type { FormInstance } from 'antd';
import type { ShopProduct } from '@/api';

interface ProductFormModalProps {
  open: boolean;
  mode: 'add' | 'edit';
  editingProduct: ShopProduct | null;
  form: FormInstance;
  onOk: () => void;
  onCancel: () => void;
}

export function ProductFormModal({
  open,
  mode,
  editingProduct,
  form,
  onOk,
  onCancel,
}: ProductFormModalProps) {
  const isEdit = mode === 'edit';

  return (
    <Modal
      title={isEdit ? '修改售价' : '新增商品'}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
      width={480}
      destroyOnClose
    >
      {isEdit && editingProduct && (
        <div style={{ marginBottom: 16, color: 'rgba(0,0,0,0.65)' }}>
          商品：{editingProduct.productName}
        </div>
      )}
      <Form form={form} layout="vertical">
        {!isEdit && (
          <>
            <Form.Item
              name="productName"
              label="商品名称"
              rules={[{ required: true, message: '请输入商品名称' }]}
            >
              <Input placeholder="请输入商品名称" maxLength={100} />
            </Form.Item>
            <Form.Item name="costPrice" label="进价（可选）">
              <InputNumber
                min={0}
                precision={2}
                prefix="¥"
                placeholder="请输入进价"
                style={{ width: '100%' }}
              />
            </Form.Item>
            <Form.Item
              name="stock"
              label="初始库存"
              rules={[{ required: true, message: '请输入库存' }]}
            >
              <InputNumber min={0} precision={0} placeholder="请输入库存" style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item name="source" label="货源（可选）">
              <Input placeholder="请输入货源" maxLength={200} />
            </Form.Item>
          </>
        )}
        <Form.Item
          name="salePrice"
          label="售价"
          rules={[{ required: true, message: '请输入售价' }]}
        >
          <InputNumber
            min={0}
            precision={2}
            prefix="¥"
            placeholder="请输入售价"
            style={{ width: '100%' }}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
