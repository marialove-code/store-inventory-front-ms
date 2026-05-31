import { Form, Input, InputNumber, Modal, Select } from 'antd';
import type { FormInstance } from 'antd';
import type { GoodsOption } from '../types';

interface OrderFormModalProps {
  open: boolean;
  form: FormInstance;
  saveLoading: boolean;
  goodsOptions: GoodsOption[];
  onGoodsChange: (goodsId: string) => void;
  onBuyQtyChange: () => void;
  onOk: () => void;
  onCancel: () => void;
}

export function OrderFormModal({
  open,
  form,
  saveLoading,
  goodsOptions,
  onGoodsChange,
  onBuyQtyChange,
  onOk,
  onCancel,
}: OrderFormModalProps) {
  return (
    <Modal title="新建订单" open={open} confirmLoading={saveLoading} onOk={onOk} onCancel={onCancel} destroyOnClose>
      <Form form={form} layout="vertical" initialValues={{ buyQty: 1 }}>
        <Form.Item name="userName" label="下单用户" rules={[{ required: true, message: '请输入下单用户' }]}>
          <Input placeholder="用户名称" maxLength={50} />
        </Form.Item>
        <Form.Item name="goodsId" label="商品名称" rules={[{ required: true, message: '请选择商品' }]}>
          <Select
            showSearch
            placeholder="请选择商品"
            optionFilterProp="label"
            options={goodsOptions}
            onChange={onGoodsChange}
          />
        </Form.Item>
        <Form.Item name="costPrice" label="进货价（成本价）">
          <InputNumber min={0} precision={2} style={{ width: '100%' }} addonBefore="¥" disabled />
        </Form.Item>
        <Form.Item name="salePrice" label="售价">
          <InputNumber min={0} precision={2} style={{ width: '100%' }} addonBefore="¥" disabled />
        </Form.Item>
        <Form.Item
          name="buyQty"
          label="购买数量"
          rules={[
            { required: true, message: '请输入购买数量' },
            { type: 'number', min: 1, message: '数量至少为 1' },
          ]}
        >
          <InputNumber
            min={1}
            precision={0}
            style={{ width: '100%' }}
            onChange={onBuyQtyChange}
          />
        </Form.Item>
        <Form.Item
          name="orderAmount"
          label="订单金额"
          tooltip="根据售价 × 购买数量自动计算"
          rules={[{ required: true, message: '请先选择商品并填写数量' }]}
        >
          <InputNumber min={0} precision={2} style={{ width: '100%' }} addonBefore="¥" disabled />
        </Form.Item>
        <Form.Item name="remark" label="备注">
          <Input.TextArea rows={2} maxLength={200} placeholder="选填" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
