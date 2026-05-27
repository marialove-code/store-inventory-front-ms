import { Form, Input, Modal } from 'antd';
import type { FormInstance } from 'antd';
import type { AuditAction, RefundItem } from '../types';
import { formatAmount } from '../../shared/utils';

interface RefundAuditModalProps {
  open: boolean;
  action: AuditAction | null;
  auditingRow: RefundItem | null;
  form: FormInstance;
  saveLoading: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function RefundAuditModal({
  open,
  action,
  auditingRow,
  form,
  saveLoading,
  onOk,
  onCancel,
}: RefundAuditModalProps) {
  const isApprove = action === 'approve';

  return (
    <Modal
      title={isApprove ? '通过退款' : '拒绝退款'}
      open={open}
      confirmLoading={saveLoading}
      onOk={onOk}
      onCancel={onCancel}
      okType={isApprove ? 'primary' : 'danger'}
      destroyOnClose
    >
      {auditingRow && (
        <p style={{ color: '#666', marginBottom: 16 }}>
          订单 {auditingRow.orderNo} · 退款金额 {formatAmount(auditingRow.refundAmount)}
          {isApprove && '（通过后将自动回滚库存）'}
        </p>
      )}
      <Form form={form} layout="vertical">
        <Form.Item name="remark" label="审核备注">
          <Input.TextArea rows={3} maxLength={200} showCount placeholder="选填" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
