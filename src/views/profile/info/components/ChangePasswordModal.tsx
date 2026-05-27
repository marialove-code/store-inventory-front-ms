import { Form, Input, Modal } from 'antd';
import type { FormInstance } from 'antd';

interface ChangePasswordModalProps {
  open: boolean;
  form: FormInstance;
  loading: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export function ChangePasswordModal({ open, form, loading, onOk, onCancel }: ChangePasswordModalProps) {
  return (
    <Modal
      title="修改密码"
      open={open}
      confirmLoading={loading}
      onOk={onOk}
      onCancel={onCancel}
      destroyOnClose
      width={480}
    >
      <p style={{ color: '#666', marginBottom: 16 }}>修改密码后将模拟强制重新登录，请妥善保管新密码。</p>
      <Form form={form} layout="vertical">
        <Form.Item name="oldPassword" label="旧密码" rules={[{ required: true, message: '请输入旧密码' }]}>
          <Input.Password placeholder="请输入当前登录密码" />
        </Form.Item>
        <Form.Item
          name="newPassword"
          label="新密码"
          rules={[
            { required: true, message: '请输入新密码' },
            { min: 6, message: '密码至少 6 位' },
          ]}
        >
          <Input.Password placeholder="请输入新密码" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="确认密码"
          dependencies={['newPassword']}
          rules={[
            { required: true, message: '请再次输入新密码' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('newPassword') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('两次输入的密码不一致'));
              },
            }),
          ]}
        >
          <Input.Password placeholder="请再次输入新密码" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
