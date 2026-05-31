import { Form, Input, Modal } from 'antd';
import type { FormInstance } from 'antd';
import type { DeliveryOrderItem } from '../types';

interface DeliveryFormModalProps {
  open: boolean;
  deliveryRow: DeliveryOrderItem | null;
  form: FormInstance;
  saveLoading: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function DeliveryFormModal({
  open,
  deliveryRow,
  form,
  saveLoading,
  onOk,
  onCancel,
}: DeliveryFormModalProps) {
  return (
    <Modal
      title={`订单发货${deliveryRow ? ` - ${deliveryRow.orderNo}` : ''}`}
      open={open}
      confirmLoading={saveLoading}
      onOk={onOk}
      onCancel={onCancel}
      destroyOnClose
    >
      {deliveryRow && (
        <p style={{ color: '#666', marginBottom: 16 }}>
          商品：{deliveryRow.goodsName} × {deliveryRow.buyQty}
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
