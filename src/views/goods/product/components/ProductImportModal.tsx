import React from 'react';
import { Button, Modal, Space, Typography, Upload } from 'antd';
import type { UploadProps } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { IMPORT_ACCEPT } from '../constants';
import styles from '../styles.module.css';

const { Text } = Typography;

export interface ProductImportModalProps {
  open: boolean;
  importUploading: boolean;
  templateLoading: boolean;
  onCancel: () => void;
  onDownloadTemplate: () => void;
  beforeImportUpload: UploadProps['beforeUpload'];
  handleImportUpload: UploadProps['customRequest'];
}

const ProductImportModal: React.FC<ProductImportModalProps> = ({
  open,
  importUploading,
  templateLoading,
  onCancel,
  onDownloadTemplate,
  beforeImportUpload,
  handleImportUpload,
}) => (
  <Modal
    title="批量导入商品"
    open={open}
    footer={null}
    onCancel={() => !importUploading && onCancel()}
    maskClosable={!importUploading}
    width={480}
    destroyOnClose
  >
    <div className={styles.importHint}>
      <Text type="secondary">请先下载模板，按模板填写后上传 Excel（.xlsx / .xls）。</Text>
    </div>
    <Space direction="vertical" size="middle" className={styles.importUpload}>
      <Button loading={templateLoading} onClick={onDownloadTemplate}>
        下载导入模板
      </Button>
      <Upload
        accept={IMPORT_ACCEPT}
        maxCount={1}
        showUploadList={false}
        beforeUpload={beforeImportUpload}
        customRequest={handleImportUpload}
      >
        <Button type="primary" icon={<UploadOutlined />} loading={importUploading} block>
          选择文件并导入
        </Button>
      </Upload>
    </Space>
  </Modal>
);

export default ProductImportModal;
