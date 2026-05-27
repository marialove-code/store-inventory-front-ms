import { Form, Input, InputNumber, Modal, Select } from 'antd';
import type { FormInstance } from 'antd';
import type { GoodsOption } from '../types';

interface ReceiptFormModalProps {
  open: boolean;
  form: FormInstance;
  saveLoading: boolean;
  goodsOptions: GoodsOption[];
  onOk: () => void;
  onCancel: () => void;
}

export function ReceiptFormModal({
  open,
  form,
  saveLoading,
  goodsOptions,
  onOk,
  onCancel,
}: ReceiptFormModalProps) {
  return (
    <Modal title="新增入库" open={open} confirmLoading={saveLoading} onOk={onOk} onCancel={onCancel} destroyOnClose>
      <Form form={form} layout="vertical">
        <Form.Item name="goodsId" label="商品名称" rules={[{ required: true, message: '请选择商品' }]}>
          <Select
            showSearch
            placeholder="请选择商品"
            optionFilterProp="label"
            options={goodsOptions}
          />
        </Form.Item>
        <Form.Item
          name="receiptQty"
          label="入库数量"
          rules={[
            { required: true, message: '请输入入库数量' },
            { type: 'number', min: 1, message: '入库数量至少为 1' },
          ]}
        >
          <InputNumber min={1} precision={0} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="remark" label="备注">
          <Input.TextArea rows={3} maxLength={200} showCount placeholder="选填" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
