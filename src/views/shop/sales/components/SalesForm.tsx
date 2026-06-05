import { Button, Card, Descriptions, Form, Input, InputNumber, Modal, Select, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  EyeOutlined,
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import type { FormInstance } from 'antd';
import type { KeeperProduct, KeeperSaleRecord } from '../../shared/types';
import { formatMoney, formatSaleDate } from '../../shared/utils';
import elderStyles from '../../shared/elderStyles.module.css';
import pageStyles from '../styles.module.css';

interface RevenueBarProps {
  todayRevenue: number;
  monthRevenue: number;
  className?: string;
}

export function RevenueBar({ todayRevenue, monthRevenue, className }: RevenueBarProps) {
  return (
    <div className={[elderStyles.revenueBar, className].filter(Boolean).join(' ')}>
      <div>
        <div className={elderStyles.statItemLabel}>今日营收</div>
        <div className={elderStyles.bigNumber}>{formatMoney(todayRevenue)}</div>
      </div>
      <div>
        <div className={elderStyles.statItemLabel}>本月营收</div>
        <div className={elderStyles.bigNumber}>{formatMoney(monthRevenue)}</div>
      </div>
    </div>
  );
}

interface SalesBillingModalProps {
  open: boolean;
  form: FormInstance;
  products: KeeperProduct[];
  productsLoading?: boolean;
  submitting: boolean;
  totalAmount: number;
  onSubmit: () => void;
  onCancel: () => void;
}

export function SalesBillingModal({
  open,
  form,
  products,
  productsLoading,
  submitting,
  totalAmount,
  onSubmit,
  onCancel,
}: SalesBillingModalProps) {
  return (
    <Modal
      rootClassName="shop-elder-modal-root"
      title="开单记账"
      open={open}
      onCancel={onCancel}
      onOk={onSubmit}
      okText="保存开单"
      cancelText="取消"
      confirmLoading={submitting}
      width={520}
      maskClosable={false}
      destroyOnClose
    >
      <Form form={form} layout="vertical" preserve={false} initialValues={{ quantity: 1 }}>
        <Form.Item
          name="productId"
          label="选择商品"
          rules={[{ required: true, message: '请选择商品' }]}
        >
          <Select
            size="large"
            placeholder="请选择商品"
            loading={productsLoading}
            showSearch
            optionFilterProp="label"
            options={products.map((item) => ({
              value: item.id,
              label: `${item.productName}（库存 ${item.stock} 件，售价 ¥${item.salePrice}）`,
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
          <InputNumber size="large" min={1} precision={0} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          name="salePrice"
          label="销售单价（自动带入售价，可修改）"
          rules={[
            { required: true, message: '请输入销售单价' },
            { type: 'number', min: 0, message: '单价不能为负数' },
          ]}
        >
          <InputNumber
            size="large"
            min={0}
            precision={2}
            prefix="¥"
            style={{ width: '100%' }}
          />
        </Form.Item>
        <div className={elderStyles.totalAmountBox}>实收总金额：{formatMoney(totalAmount)}</div>
      </Form>
    </Modal>
  );
}

interface HistoryTableProps {
  keyword: string;
  loading?: boolean;
  onKeywordChange: (v: string) => void;
  onSearch: () => void;
  onReset: () => void;
  onOpenBilling: () => void;
  records: KeeperSaleRecord[];
  pagination: { current: number; pageSize: number; total: number };
  onPageChange: (page: number, pageSize: number) => void;
  onViewDetail: (record: KeeperSaleRecord) => void;
}

export function HistoryTable({
  keyword,
  loading,
  onKeywordChange,
  onSearch,
  onReset,
  onOpenBilling,
  records,
  pagination,
  onPageChange,
  onViewDetail,
}: HistoryTableProps) {
  const columns: ColumnsType<KeeperSaleRecord> = [
    {
      title: '售卖日期',
      dataIndex: 'saleTime',
      key: 'saleTime',
      width: 190,
      ellipsis: true,
      render: (v) => formatSaleDate(v),
    },
    {
      title: '商品名称',
      dataIndex: 'productName',
      key: 'productName',
      width: 200,
      ellipsis: true,
    },
    {
      title: '售卖单价',
      dataIndex: 'salePrice',
      key: 'salePrice',
      width: 130,
      ellipsis: true,
      render: (v) => formatMoney(v),
    },
    {
      title: '购买数量',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 110,
      ellipsis: true,
    },
    {
      title: '实收金额',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 140,
      ellipsis: true,
      render: (v) => <span className="shop-elder-emphasis">{formatMoney(v)}</span>,
    },
    {
      title: '操作',
      key: 'action',
      width: 130,
      fixed: 'right',
      render: (_, record) => (
        <Button type="link" size="large" icon={<EyeOutlined />} onClick={() => onViewDetail(record)}>
          详情
        </Button>
      ),
    },
  ];

  return (
    <Card
      bordered={false}
      className={`${elderStyles.sectionCard} ${pageStyles.historyCard}`}
      title="销售流水"
    >
      <div className={`${elderStyles.toolbar} ${pageStyles.toolbar}`}>
        <Input
          className={elderStyles.searchInput}
          size="large"
          placeholder="商品名称"
          allowClear
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          onPressEnter={onSearch}
        />
        <Button type="primary" size="large" icon={<SearchOutlined />} onClick={onSearch}>
          搜索
        </Button>
        <Button size="large" icon={<ReloadOutlined />} onClick={onReset}>
          重置
        </Button>
        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={onOpenBilling}>
          开单记账
        </Button>
      </div>
      <div className={`shop-elder-table ${pageStyles.tableWrap} shop-sales-table-wrap`}>
        <Table<KeeperSaleRecord>
          rowKey="id"
          loading={loading}
          columns={columns}
          dataSource={records}
          tableLayout="fixed"
          scroll={{ x: 1000 }}
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            total: pagination.total,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: onPageChange,
          }}
        />
      </div>
    </Card>
  );
}

interface SaleDetailModalProps {
  open: boolean;
  record: KeeperSaleRecord | null;
  onClose: () => void;
}

export function SaleDetailModal({ open, record, onClose }: SaleDetailModalProps) {
  return (
    <Modal
      rootClassName="shop-elder-modal-root"
      title="销售详情"
      open={open}
      onCancel={onClose}
      footer={null}
      width={520}
      destroyOnClose
    >
      {record && (
        <Descriptions column={1} bordered size="middle">
          <Descriptions.Item label="售卖日期">{formatSaleDate(record.saleTime)}</Descriptions.Item>
          <Descriptions.Item label="商品名称">{record.productName}</Descriptions.Item>
          <Descriptions.Item label="售卖单价">{formatMoney(record.salePrice)}</Descriptions.Item>
          <Descriptions.Item label="购买数量">{record.quantity} 件</Descriptions.Item>
          <Descriptions.Item label="实收金额">
            <span className="shop-elder-detail-amount">{formatMoney(record.totalAmount)}</span>
          </Descriptions.Item>
        </Descriptions>
      )}
    </Modal>
  );
}
