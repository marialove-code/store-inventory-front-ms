import { Form, Input, InputNumber, Modal } from 'antd';
import type { FormInstance } from 'antd';
import type { KeeperProduct } from '../../shared/types';

interface ProductFormModalProps {
  open: boolean;
  mode: 'add' | 'edit';
  editingProduct: KeeperProduct | null;
  form: FormInstance;
  confirmLoading?: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function ProductFormModal({
  open,
  mode,
  editingProduct,
  form,
  confirmLoading,
  onOk,
  onCancel,
}: ProductFormModalProps) {
  const isEdit = mode === 'edit';

  return (
    <Modal
      rootClassName="shop-elder-modal-root"
      title={isEdit ? '修改商品（补货/调价）' : '新增商品'}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
      width={520}
      okText="保存"
      cancelText="取消"
      confirmLoading={confirmLoading}
      destroyOnClose
    >
      {isEdit && editingProduct && (
        <div className="shop-elder-form-hint" style={{ marginBottom: 16 }}>
          商品：{editingProduct.productName}（当前库存 {editingProduct.stock} 件）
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
              <Input size="large" placeholder="请输入商品名称" maxLength={100} />
            </Form.Item>
            <Form.Item
              name="stock"
              label="初始库存"
              rules={[{ required: true, message: '请输入初始库存' }]}
            >
              <InputNumber
                size="large"
                min={0}
                precision={0}
                placeholder="请输入初始库存"
                style={{ width: '100%' }}
              />
            </Form.Item>
          </>
        )}
        {isEdit && (
          <Form.Item
            name="receiptQty"
            label="本次入库数量"
            rules={[{ required: true, message: '请输入入库数量' }]}
          >
            <InputNumber
              size="large"
              min={0}
              precision={0}
              placeholder="补货数量，不补货填 0"
              style={{ width: '100%' }}
            />
          </Form.Item>
        )}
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
      </Form>
    </Modal>
  );
}
