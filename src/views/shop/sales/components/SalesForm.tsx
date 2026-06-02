import { Button, Card, Form, InputNumber, Select, Space } from 'antd';
import type { FormInstance } from 'antd';
import type { ShopProductOption } from '@/api';
import styles from '../../shared/styles.module.css';

interface SalesFormProps {
  form: FormInstance;
  options: ShopProductOption[];
  loadingOptions: boolean;
  submitting: boolean;
  selectedProduct: ShopProductOption | null;
  totalAmount: number;
  profit: number;
  onSubmit: () => void;
  onReset: () => void;
}

function formatMoney(value: number) {
  return `¥${value.toFixed(2)}`;
}

export function SalesForm({
  form,
  options,
  loadingOptions,
  submitting,
  selectedProduct,
  totalAmount,
  profit,
  onSubmit,
  onReset,
}: SalesFormProps) {
  return (
    <Card title="销售开单" bordered={false} className={styles.salesCard}>
      <Form form={form} layout="vertical" initialValues={{ quantity: 1 }}>
        <Form.Item
          name="productId"
          label="选择商品"
          rules={[{ required: true, message: '请选择商品' }]}
        >
          <Select
            placeholder="请选择商品"
            loading={loadingOptions}
            showSearch
            optionFilterProp="label"
            options={options.map((item) => ({
              value: item.id,
              label: `${item.productName}（库存 ${item.stock}）`,
            }))}
          />
        </Form.Item>

        <Form.Item
          name="quantity"
          label="购买数量"
          rules={[
            { required: true, message: '请输入数量' },
            { type: 'number', min: 1, message: '数量至少为 1' },
          ]}
        >
          <InputNumber min={1} precision={0} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item name="salePrice" label="销售单价">
          <InputNumber
            disabled
            prefix="¥"
            precision={2}
            style={{ width: '100%' }}
            placeholder="选择商品后自动回填"
          />
        </Form.Item>

        {selectedProduct && (
          <div className={styles.summaryBox}>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>单笔总金额</span>
              <span className={styles.summaryValue}>{formatMoney(totalAmount)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>单笔利润</span>
              <span className={`${styles.summaryValue} ${styles.summaryProfit}`}>
                {formatMoney(profit)}
              </span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>当前库存</span>
              <span className={styles.summaryValue}>{selectedProduct.stock}</span>
            </div>
          </div>
        )}

        <Form.Item>
          <Space>
            <Button type="primary" loading={submitting} onClick={onSubmit}>
              提交开单
            </Button>
            <Button onClick={onReset}>重置</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}
