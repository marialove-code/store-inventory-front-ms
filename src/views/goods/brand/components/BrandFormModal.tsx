import { Form, Input, Modal, Switch, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import type { FormInstance } from 'antd';
import type { UploadProps } from 'antd';
import { LOGO_ACCEPT } from '../types';
import { resolveUploadUrl } from '@/utils/common';
import styles from '../styles.module.css';

interface BrandFormModalProps {
  open: boolean;
  isEdit: boolean;
  form: FormInstance;
  logoUrl: string;
  onOk: () => void;
  onCancel: () => void;
  beforeLogoUpload: UploadProps['beforeUpload'];
  customLogoUpload: UploadProps['customRequest'];
}

export function BrandFormModal({
  open,
  isEdit,
  form,
  logoUrl,
  onOk,
  onCancel,
  beforeLogoUpload,
  customLogoUpload,
}: BrandFormModalProps) {
  return (
    <Modal
      title={isEdit ? '编辑品牌' : '新增品牌'}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      maskClosable={false}
      width={520}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item name="logo" label="品牌 Logo" hidden>
          <Input />
        </Form.Item>
        <Form.Item label="品牌 Logo">
          <Upload
            accept={LOGO_ACCEPT}
            showUploadList={false}
            beforeUpload={beforeLogoUpload}
            customRequest={customLogoUpload}
          >
            <div className={styles.logoUploadBox}>
              {logoUrl ? (
                <img src={resolveUploadUrl(logoUrl) ?? logoUrl} alt="logo" className={styles.logoPreview} />
              ) : (
                <>
                  <UploadOutlined className={styles.logoPlaceholderIcon} />
                  <span className={styles.logoPlaceholderText}>上传 Logo</span>
                </>
              )}
            </div>
          </Upload>
        </Form.Item>
        <Form.Item
          name="brandName"
          label="品牌名称"
          rules={[{ required: true, message: '请输入品牌名称' }]}
        >
          <Input placeholder="请输入品牌名称" />
        </Form.Item>
        <Form.Item name="brandCode" label="品牌编码">
          <Input placeholder="请输入品牌编码" disabled={isEdit} />
        </Form.Item>
        <Form.Item name="sort" label="排序" rules={[{ required: true, message: '请输入排序' }]}>
          <Input type="number" placeholder="数字越小越靠前" />
        </Form.Item>
        <Form.Item name="status" label="状态" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
        <Form.Item name="remark" label="备注">
          <Input.TextArea rows={3} placeholder="请输入备注" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
