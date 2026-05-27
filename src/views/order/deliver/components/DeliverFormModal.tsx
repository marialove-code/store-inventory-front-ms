import { Form, Input, Modal } from 'antd';
import type { FormInstance } from 'antd';
import type { DeliverOrderItem } from '../types';

interface DeliverFormModalProps {
  open: boolean;
  deliveringRow: DeliverOrderItem | null;
  form: FormInstance;
  saveLoading: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function DeliverFormModal({
  open,
  deliveringRow,
  form,
  saveLoading,
  onOk,
  onCancel,
}: DeliverFormModalProps) {
  return (
    <Modal
      title={`订单发货${deliveringRow ? ` - ${deliveringRow.orderNo}` : ''}`}
      open={open}
      confirmLoading={saveLoading}
      onOk={onOk}
      onCancel={onCancel}
      destroyOnClose
    >
      {deliveringRow && (
        <p style={{ color: '#666', marginBottom: 16 }}>
          商品：{deliveringRow.goodsName} × {deliveringRow.buyQty}
        </p>
      )}
      <Form form={form} layout="vertical">
        <Form.Item
          name="logisticsNo"
          label="物流单号"
          rules={[{ required: true, message: '请输入物流单号' }]}
        >
          <Input placeholder="物流公司运单号" maxLength={64} />
        </Form.Item>
        <Form.Item name="remark" label="备注">
          <Input.TextArea rows={3} maxLength={200} showCount placeholder="选填" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
