import { Form, Input, InputNumber, Modal, Select } from 'antd';
import type { FormInstance } from 'antd';

interface UserFormModalProps {
  open: boolean;
  form: FormInstance;
  saveLoading: boolean;
  onOk: () => void;
  onCancel: () => void;
}

const SEX_OPTIONS = [
  { label: '女', value: 0 },
  { label: '男', value: 1 },
  { label: '未知', value: 2 },
];

export function UserFormModal({ open, form, saveLoading, onOk, onCancel }: UserFormModalProps) {
  return (
    <Modal
      title="编辑用户"
      open={open}
      confirmLoading={saveLoading}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
      destroyOnClose
      width={480}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="userName" label="用户名">
          <Input disabled />
        </Form.Item>
        <Form.Item
          name="nickName"
          label="昵称"
          rules={[{ required: true, message: '请输入昵称' }]}
        >
          <Input maxLength={30} placeholder="请输入昵称" />
        </Form.Item>
        <Form.Item name="age" label="年龄">
          <InputNumber min={0} max={150} precision={0} style={{ width: '100%' }} placeholder="选填" />
        </Form.Item>
        <Form.Item name="sex" label="性别" rules={[{ required: true, message: '请选择性别' }]}>
          <Select options={SEX_OPTIONS} placeholder="请选择性别" />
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
      </Form>
    </Modal>
  );
}
