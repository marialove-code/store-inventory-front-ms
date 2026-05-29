import React from 'react';
import {
  Col,
  Form,
  Input,
  InputNumber,
  Modal,
  Row,
  Select,
  Switch,
  TreeSelect,
  Upload,
} from 'antd';
import type { FormInstance } from 'antd';
import type { UploadFile, UploadProps } from 'antd';
import { IMG_ACCEPT } from '../constants';
import type { Product, CategoryTreeNode, BrandOption } from '../types';
import styles from '../styles.module.css';

const { Option } = Select;

export interface ProductFormModalProps {
  open: boolean;
  editingProduct: Product | null;
  form: FormInstance;
  fileList: UploadFile[];
  setFileList: React.Dispatch<React.SetStateAction<UploadFile[]>>;
  categoryTree: CategoryTreeNode[];
  brandOptions: BrandOption[];
  onOk: () => void;
  onCancel: () => void;
  beforeImageUpload: UploadProps['beforeUpload'];
  customImageUpload: UploadProps['customRequest'];
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({
  open,
  editingProduct,
  form,
  fileList,
  setFileList,
  categoryTree,
  brandOptions,
  onOk,
  onCancel,
  beforeImageUpload,
  customImageUpload,
}) => (
  <Modal
    title={editingProduct ? '编辑商品' : '新增商品'}
    open={open}
    onOk={onOk}
    onCancel={onCancel}
    maskClosable={false}
    width={640}
    destroyOnClose
  >
    <Form form={form} layout="vertical">
      <Form.Item label="商品图片">
        <Upload
          listType="picture-card"
          accept={IMG_ACCEPT}
          fileList={fileList}
          customRequest={customImageUpload}
          beforeUpload={beforeImageUpload}
          onChange={({ fileList: fl }) => {
            setFileList(
              fl.map((f) => ({
                ...f,
                url: f.url || (f.response as string),
              }))
            );
          }}
        >
          {fileList.length < 5 && '+ 上传'}
        </Upload>
      </Form.Item>
      <Form.Item
        name="productName"
        label="商品名称"
        rules={[{ required: true, message: '请输入商品名称' }]}
      >
        <Input placeholder="请输入商品名称" />
      </Form.Item>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item name="specModel" label="规格型号">
            <Input placeholder="请输入规格型号" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="unit" label="单位">
            <Input placeholder="如：件、箱、kg" />
          </Form.Item>
        </Col>
      </Row>
      <Form.Item name="productCode" label="商品编码">
        <Input
          placeholder="请输入商品编码"
          disabled={!!editingProduct}
          className={styles.productCodeInput}
        />
      </Form.Item>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item name="categoryId" label="商品分类" rules={[{ required: true, message: '请选择分类' }]}>
            <TreeSelect treeData={categoryTree} placeholder="请选择分类" treeDefaultExpandAll />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="brandId" label="商品品牌">
            <Select placeholder="请选择品牌" allowClear>
              {brandOptions.map((b) => (
                <Option key={b.id} value={b.id}>
                  {b.brandName}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item name="supplierName" label="供应商">
            <Input placeholder="请输入供应商" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="manufacturer" label="厂家">
            <Input placeholder="请输入厂家" />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={8}>
          <Form.Item name="costPrice" label="进货价（成本价）">
            <InputNumber min={0} precision={2} className={styles.fullWidth} addonBefore="¥" />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item name="salePrice" label="售价" rules={[{ required: true, message: '请输入售价' }]}>
            <InputNumber min={0} precision={2} className={styles.fullWidth} addonBefore="¥" />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item name="actualSalePrice" label="实际售价">
            <InputNumber
              min={0}
              precision={2}
              className={styles.fullWidth}
              addonBefore="¥"
              placeholder="成交/挂牌实价"
            />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={8}>
          <Form.Item name="showcasePosition" label="橱窗位置">
            <Input placeholder="如：A区-01" />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            name="stock"
            label="当前库存"
            tooltip={editingProduct ? '请在库存管理模块维护库存数量' : undefined}
          >
            <InputNumber
              min={0}
              className={styles.fullWidth}
              disabled={!!editingProduct}
              placeholder={editingProduct ? '仅展示' : undefined}
            />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            name="stockWarn"
            label="库存预警值"
            tooltip={editingProduct ? '库存数量请在库存管理模块维护' : undefined}
          >
            <InputNumber
              min={0}
              className={styles.fullWidth}
              placeholder="低于此值预警"
            />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={8}>
          <Form.Item name="sort" label="排序">
            <InputNumber min={0} className={styles.fullWidth} />
          </Form.Item>
        </Col>
      </Row>
      <Form.Item name="shelfStatus" label="上架状态" valuePropName="checked">
        <Switch checkedChildren="上架" unCheckedChildren="下架" />
      </Form.Item>
    </Form>
  </Modal>
);

export default ProductFormModal;
