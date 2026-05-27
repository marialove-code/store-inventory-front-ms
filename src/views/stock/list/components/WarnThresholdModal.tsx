import { Form, InputNumber, Modal } from 'antd';
import type { FormInstance } from 'antd';
import type { StockListItem } from '../types';

interface WarnThresholdModalProps {
  open: boolean;
  editingRow: StockListItem | null;
  form: FormInstance;
  saveLoading: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function WarnThresholdModal({
  open,
  editingRow,
  form,
  saveLoading,
  onOk,
  onCancel,
}: WarnThresholdModalProps) {
  return (
    <Modal
      title={`编辑预警阈值${editingRow ? ` - ${editingRow.goodsName}` : ''}`}
      open={open}
      confirmLoading={saveLoading}
      onOk={onOk}
      onCancel={onCancel}
      destroyOnClose
    >
      <p style={{ color: '#666', marginBottom: 16 }}>
        当前可用库存：{editingRow?.availableStock ?? '-'}（库存数量不可编辑，仅可调整预警阈值）
      </p>
      <Form form={form} layout="vertical">
        <Form.Item
          name="warnThreshold"
          label="预警阈值"
          rules={[
            { required: true, message: '请输入预警阈值' },
            { type: 'number', min: 0, message: '阈值不能小于 0' },
          ]}
        >
          <InputNumber min={0} precision={0} style={{ width: '100%' }} placeholder="低于该值将触发预警" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
