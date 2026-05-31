import { Form, Input, InputNumber, Modal } from 'antd';
import type { FormInstance } from 'antd';
import type { OrderItem } from '../types';
import { formatAmount } from '../../shared/utils';

interface RefundApplyModalProps {
  open: boolean;
  order: OrderItem | null;
  form: FormInstance;
  saveLoading: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function RefundApplyModal({ open, order, form, saveLoading, onOk, onCancel }: RefundApplyModalProps) {
  return (
    <Modal
      title={order ? `发起退款 - ${order.orderNo}` : '发起退款'}
      open={open}
      confirmLoading={saveLoading}
      onOk={onOk}
      onCancel={onCancel}
      destroyOnClose
    >
      {order && (
        <p style={{ color: '#666', marginBottom: 16 }}>
          {order.userName} · {order.goodsName} × {order.buyQty} · 订单金额 {formatAmount(order.orderAmount)}
        </p>
      )}
      <Form form={form} layout="vertical">
        <Form.Item
          name="refundAmount"
          label="退款金额"
          rules={[
            { required: true, message: '请输入退款金额' },
            {
              validator: (_, value) => {
                if (value == null || value === '') return Promise.resolve();
                const max = order?.orderAmount ?? 0;
                if (Number(value) > 0 && Number(value) <= max) return Promise.resolve();
                return Promise.reject(new Error(`退款金额须大于 0 且不超过 ${formatAmount(max)}`));
              },
            },
          ]}
        >
          <InputNumber
            min={0.01}
            max={order?.orderAmount}
            precision={2}
            style={{ width: '100%' }}
            addonBefore="¥"
            placeholder="默认与订单金额一致"
          />
        </Form.Item>
        <Form.Item name="remark" label="申请原因">
          <Input.TextArea rows={3} maxLength={200} showCount placeholder="选填" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
