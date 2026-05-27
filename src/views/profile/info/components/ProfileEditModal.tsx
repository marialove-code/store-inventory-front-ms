import { Form, Input, Modal } from 'antd';
import type { FormInstance } from 'antd';

interface ProfileEditModalProps {
  open: boolean;
  form: FormInstance;
  onOk: () => void;
  onCancel: () => void;
}

export function ProfileEditModal({ open, form, onOk, onCancel }: ProfileEditModalProps) {
  return (
    <Modal title="编辑个人信息" open={open} onOk={onOk} onCancel={onCancel} destroyOnClose width={480}>
      <Form form={form} layout="vertical">
        <Form.Item name="username" label="用户昵称" rules={[{ required: true, message: '请输入用户昵称' }]}>
          <Input maxLength={30} placeholder="请输入用户昵称" />
        </Form.Item>
        <Form.Item
          name="phone"
          label="手机号"
          rules={[
            { required: true, message: '请输入手机号' },
            { pattern: /^1\d{10}$/, message: '请输入正确的手机号' },
          ]}
        >
          <Input maxLength={11} placeholder="请输入 11 位手机号" />
        </Form.Item>
        <Form.Item
          name="email"
          label="邮箱"
          rules={[
            { required: true, message: '请输入邮箱' },
            { type: 'email', message: '邮箱格式不正确' },
          ]}
        >
          <Input maxLength={64} placeholder="请输入邮箱地址" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
