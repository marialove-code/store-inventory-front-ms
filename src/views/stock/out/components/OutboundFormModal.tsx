import { Form, Input, InputNumber, Modal, Select } from 'antd';
import type { FormInstance } from 'antd';
import type { GoodsOption } from '../types';

interface OutboundFormModalProps {
  open: boolean;
  form: FormInstance;
  saveLoading: boolean;
  goodsOptions: GoodsOption[];
  onOk: () => void;
  onCancel: () => void;
}

export function OutboundFormModal({
  open,
  form,
  saveLoading,
  goodsOptions,
  onOk,
  onCancel,
}: OutboundFormModalProps) {
  return (
    <Modal title="新增出库" open={open} confirmLoading={saveLoading} onOk={onOk} onCancel={onCancel} destroyOnClose>
      <p style={{ color: '#666', marginBottom: 12 }}>出库将校验可用库存，不足时无法提交。</p>
      <Form form={form} layout="vertical">
        <Form.Item name="goodsId" label="商品名称" rules={[{ required: true, message: '请选择商品' }]}>
          <Select showSearch placeholder="请选择商品" optionFilterProp="label" options={goodsOptions} />
        </Form.Item>
        <Form.Item
          name="outboundQty"
          label="出库数量"
          rules={[
            { required: true, message: '请输入出库数量' },
            { type: 'number', min: 1, message: '出库数量至少为 1' },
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
