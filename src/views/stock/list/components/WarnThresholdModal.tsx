import { Form, InputNumber, Modal, Row, Col } from 'antd';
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
      title={`编辑库存${editingRow ? ` - ${editingRow.goodsName}` : ''}`}
      open={open}
      confirmLoading={saveLoading}
      onOk={onOk}
      onCancel={onCancel}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="stock"
              label="可用库存"
              rules={[
                { required: true, message: '请输入可用库存' },
                { type: 'number', min: 0, message: '库存不能小于 0' },
              ]}
            >
              <InputNumber min={0} precision={0} style={{ width: '100%' }} placeholder="当前可用库存" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="stockWarn"
              label="预警阈值"
              rules={[
                { required: true, message: '请输入预警阈值' },
                { type: 'number', min: 0, message: '阈值不能小于 0' },
              ]}
            >
              <InputNumber min={0} precision={0} style={{ width: '100%' }} placeholder="低于此值预警" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
}
