import React, { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Input,
  message,
  Modal,
  Switch,
  Space,
  Card,
  Typography,
  Form,
  Select,
  TreeSelect,
  InputNumber,
  Upload,
  Image,
  Row,
  Col,
  Tag,
} from 'antd';
import type { ColumnsType, TableProps } from 'antd/es/table';
import type { UploadFile, UploadProps } from 'antd';
import {
  SearchOutlined,
  ReloadOutlined,
  DeleteOutlined,
  PlusOutlined,
  EditOutlined,
  DownOutlined,
  UpOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { request } from '@/api';
import { usePermission } from '@/hooks';
import { NoPermissionPage } from '@/components/common';
import { PERMISSIONS } from '@/constants';

const { Text } = Typography;
const { Option } = Select;

/** 商品实体 */
interface Product {
  id: string;
  mainImage?: string;
  images?: string[];
  productName: string;
  specModel?: string;
  productCode?: string;
  barCode?: string;
  categoryId?: string;
  categoryName?: string;
  brandId?: string;
  brandName?: string;
  supplierName?: string;
  manufacturer?: string;
  unit?: string;
  costPrice?: number;
  salePrice?: number;
  price?: number;
  stock?: number;
  stockWarn?: number;
  showcasePosition?: string;
  shelfStatus: number;
  sort?: number;
  createTime: string;
}

const formatMoney = (v?: number) => (v != null && !Number.isNaN(v) ? `¥${Number(v).toFixed(2)}` : '-');

/** 毛利率 = (售价 - 成本价) / 售价 */
const calcGrossMargin = (cost?: number, sale?: number): string => {
  const s = sale ?? 0;
  const c = cost ?? 0;
  if (s <= 0) return '-';
  return `${(((s - c) / s) * 100).toFixed(2)}%`;
};

const getSalePrice = (record: Product) => record.salePrice ?? record.price;

interface CategoryTreeNode {
  title: string;
  value: string;
  key: string;
  children?: CategoryTreeNode[];
}

interface BrandOption {
  id: string;
  brandName: string;
}

const IMG_ACCEPT = '.png,.jpg,.jpeg,.webp';
const IMG_MAX_SIZE = 5 * 1024 * 1024;

const ProductListPage: React.FC = () => {
  const canList = usePermission(PERMISSIONS.GOODS_PRODUCT.LIST);
  const canAdd = usePermission(PERMISSIONS.GOODS_PRODUCT.ADD);
  const canEdit = usePermission(PERMISSIONS.GOODS_PRODUCT.EDIT);
  const canDelete = usePermission(PERMISSIONS.GOODS_PRODUCT.DELETE);
  const canBatchDelete = usePermission(PERMISSIONS.GOODS_PRODUCT.BATCH_DELETE);
  const canShelf = usePermission(PERMISSIONS.GOODS_PRODUCT.SHELF);
  const canBatchShelf = usePermission(PERMISSIONS.GOODS_PRODUCT.BATCH_SHELF);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [shelfLoadingId, setShelfLoadingId] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [categoryTree, setCategoryTree] = useState<CategoryTreeNode[]>([]);
  const [brandOptions, setBrandOptions] = useState<BrandOption[]>([]);

  const [searchParams, setSearchParams] = useState({
    keyword: '',
    categoryId: undefined as string | undefined,
    brandId: undefined as string | undefined,
    shelfStatus: undefined as number | undefined,
    minPrice: undefined as number | undefined,
    maxPrice: undefined as number | undefined,
    productCode: '',
  });

  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  const [sorter, setSorter] = useState<{ field?: string; order?: 'ascend' | 'descend' }>({});

  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const convertCategoryTree = (nodes: any[]): CategoryTreeNode[] =>
    nodes.map((node) => ({
      title: node.categoryName,
      value: node.id,
      key: node.id,
      children: node.children?.length ? convertCategoryTree(node.children) : undefined,
    }));

  const loadFilterOptions = async () => {
    try {
      const [catRes, brandRes]: any[] = await Promise.all([
        request.get('/goods/category/tree'),
        request.get('/goods/brand/listAll'),
      ]);
      if (catRes?.code === 200) {
        setCategoryTree(convertCategoryTree(catRes.data || []));
      }
      if (brandRes?.code === 200) {
        setBrandOptions(brandRes.data || []);
      }
    } catch {
      /* 筛选项加载失败不阻断列表 */
    }
  };

  const loadProducts = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    sortOverride?: { field?: string; order?: 'ascend' | 'descend' }
  ) => {
    setLoading(true);
    const activeSorter = sortOverride ?? sorter;
    try {
      const sortField = activeSorter.field;
      const sortOrder =
        activeSorter.order === 'ascend' ? 'asc' : activeSorter.order === 'descend' ? 'desc' : undefined;

      const res: any = await request.get('/goods/product/list', {
        params: {
          keyword: searchParams.keyword,
          categoryId: searchParams.categoryId,
          brandId: searchParams.brandId,
          shelfStatus: searchParams.shelfStatus,
          minPrice: searchParams.minPrice,
          maxPrice: searchParams.maxPrice,
          productCode: searchParams.productCode || undefined,
          pageNum,
          pageSize,
          sortField,
          sortOrder,
        },
      });

      if (res?.code === 200) {
        const pageData = res.data;
        setProducts(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取商品列表失败');
      }
    } catch (err: any) {
      console.error(err);
      message.error('加载商品列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    loadFilterOptions();
    loadProducts();
  }, [canList]);

  const handleSearch = () => loadProducts(1, pagination.pageSize);

  const handleReset = () => {
    setSearchParams({
      keyword: '',
      categoryId: undefined,
      brandId: undefined,
      shelfStatus: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      productCode: '',
    });
    setSelectedRowKeys([]);
    setSorter({});
    loadProducts(1, pagination.pageSize);
  };

  const handleTableChange: TableProps<Product>['onChange'] = (pag, _filters, sorterInfo) => {
    const s = Array.isArray(sorterInfo) ? sorterInfo[0] : sorterInfo;
    const nextSorter =
      s?.field && s.order
        ? { field: String(s.field), order: s.order as 'ascend' | 'descend' }
        : {};
    setSorter(nextSorter);
    const page = pag?.current ?? pagination.current;
    const size = pag?.pageSize ?? pagination.pageSize;
    loadProducts(page, size, nextSorter);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    form.resetFields();
    form.setFieldsValue({ shelfStatus: true, sort: 0 });
    setFileList([]);
    setModalVisible(true);
  };

  const handleEdit = (record: Product) => {
    setEditingProduct(record);
    const images = record.images?.length ? record.images : record.mainImage ? [record.mainImage] : [];
    form.setFieldsValue({
      productName: record.productName,
      specModel: record.specModel,
      productCode: record.productCode,
      barCode: record.barCode,
      categoryId: record.categoryId,
      brandId: record.brandId,
      supplierName: record.supplierName,
      manufacturer: record.manufacturer,
      unit: record.unit,
      costPrice: record.costPrice,
      salePrice: getSalePrice(record),
      stock: record.stock,
      stockWarn: record.stockWarn,
      showcasePosition: record.showcasePosition,
      sort: record.sort,
      shelfStatus: record.shelfStatus === 1,
      images,
    });
    setFileList(
      images.map((url, i) => ({
        uid: `${i}`,
        name: `image-${i}`,
        status: 'done',
        url,
      }))
    );
    setModalVisible(true);
  };

  const beforeImageUpload: UploadProps['beforeUpload'] = (file) => {
    if (file.size > IMG_MAX_SIZE) {
      message.error('单张图片不能超过 5MB');
      return Upload.LIST_IGNORE;
    }
    return true;
  };

  const customImageUpload: UploadProps['customRequest'] = async ({ file, onSuccess, onError }) => {
    const formData = new FormData();
    formData.append('file', file as File);
    try {
      const res: any = await request.post('/goods/product/uploadImage', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const path = res.data || res;
      onSuccess?.(path);
    } catch (err) {
      onError?.(err as Error);
      message.error('图片上传失败');
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const images = fileList.map((f) => f.url || (f.response as string)).filter(Boolean);
      const submitData = {
        ...values,
        shelfStatus: values.shelfStatus ? 1 : 0,
        salePrice: values.salePrice,
        price: values.salePrice,
        images,
        mainImage: images[0],
      };

      if (editingProduct) {
        await request.put(`/goods/product/${editingProduct.id}`, submitData);
        message.success('编辑成功');
      } else {
        await request.post('/goods/product', submitData);
        message.success('新增成功');
      }
      setModalVisible(false);
      loadProducts(pagination.current, pagination.pageSize);
    } catch {
      message.error(editingProduct ? '编辑失败' : '新增失败');
    }
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除该商品吗？',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete(`/goods/product/${id}`);
          message.success('删除成功');
          loadProducts(pagination.current, pagination.pageSize);
        } catch {
          message.error('删除失败');
        }
      },
    });
  };

  const handleBatchDelete = () => {
    Modal.confirm({
      title: '批量删除',
      content: `确认删除选中的 ${selectedRowKeys.length} 个商品吗？`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete('/goods/product/batch', { data: selectedRowKeys });
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadProducts(1, pagination.pageSize);
        } catch {
          message.error('批量删除失败');
        }
      },
    });
  };

  const handleShelfChange = async (id: string, shelfStatus: number) => {
    try {
      setShelfLoadingId(id);
      await request.put(`/goods/product/${id}/shelf`, null, { params: { shelfStatus } });
      message.success(shelfStatus === 1 ? '已上架' : '已下架');
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, shelfStatus } : p)));
    } catch {
      message.error('上下架操作失败');
    } finally {
      setShelfLoadingId('');
    }
  };

  const handleBatchShelf = (shelfStatus: number) => {
    const label = shelfStatus === 1 ? '上架' : '下架';
    Modal.confirm({
      title: `批量${label}`,
      content: `确定将选中的 ${selectedRowKeys.length} 个商品${label}吗？`,
      onOk: async () => {
        try {
          await request.put('/goods/product/batch/shelf', { ids: selectedRowKeys, shelfStatus });
          message.success(`批量${label}成功`);
          setSelectedRowKeys([]);
          loadProducts(pagination.current, pagination.pageSize);
        } catch {
          message.error(`批量${label}失败`);
        }
      },
    });
  };

  const columns: ColumnsType<Product> = [
    {
      title: '商品图片',
      dataIndex: 'mainImage',
      key: 'mainImage',
      width: 88,
      fixed: 'left',
      render: (url: string) =>
        url ? (
          <Image src={url} width={48} height={48} style={{ objectFit: 'cover', borderRadius: 4 }} preview />
        ) : (
          '-'
        ),
    },
    {
      title: '商品名称',
      dataIndex: 'productName',
      key: 'productName',
      width: 160,
      fixed: 'left',
      ellipsis: true,
    },
    {
      title: '规格型号',
      dataIndex: 'specModel',
      key: 'specModel',
      width: 120,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '商品编码 / 条码',
      key: 'codeBar',
      width: 140,
      render: (_, record) => (
        <div>
          {record.productCode ? <div>{record.productCode}</div> : null}
          {record.barCode ? (
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.barCode}
            </Text>
          ) : null}
          {!record.productCode && !record.barCode ? '-' : null}
        </div>
      ),
    },
    {
      title: '商品分类',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 120,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '商品品牌',
      dataIndex: 'brandName',
      key: 'brandName',
      width: 100,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '供应商 / 厂家',
      key: 'supplierManufacturer',
      width: 140,
      ellipsis: true,
      render: (_, record) => {
        const parts = [record.supplierName, record.manufacturer].filter(Boolean);
        return parts.length ? parts.join(' / ') : '-';
      },
    },
    {
      title: '单位',
      dataIndex: 'unit',
      key: 'unit',
      width: 64,
      render: (v) => v || '-',
    },
    {
      title: '进货价（成本价）',
      dataIndex: 'costPrice',
      key: 'costPrice',
      width: 120,
      sorter: true,
      render: (v: number) => formatMoney(v),
    },
    {
      title: '售价',
      key: 'salePrice',
      width: 100,
      sorter: true,
      render: (_, record) => formatMoney(getSalePrice(record)),
    },
    {
      title: '毛利率',
      key: 'grossMargin',
      width: 88,
      render: (_, record) => calcGrossMargin(record.costPrice, getSalePrice(record)),
    },
    {
      title: '当前库存',
      dataIndex: 'stock',
      key: 'stock',
      width: 96,
      sorter: true,
      render: (stock: number | undefined, record) => {
        const qty = stock ?? 0;
        const warn = record.stockWarn;
        const isLow = warn != null && qty <= warn;
        return (
          <Space size={4}>
            <span style={isLow ? { color: '#cf1322', fontWeight: 500 } : undefined}>{qty}</span>
            {isLow && <Tag color="error">低</Tag>}
          </Space>
        );
      },
    },
    {
      title: '库存预警',
      dataIndex: 'stockWarn',
      key: 'stockWarn',
      width: 96,
      render: (warn: number | undefined, record) => {
        if (warn == null) return '-';
        const qty = record.stock ?? 0;
        return qty <= warn ? <Tag color="warning">预警</Tag> : <span>{warn}</span>;
      },
    },
    {
      title: '橱窗位置',
      dataIndex: 'showcasePosition',
      key: 'showcasePosition',
      width: 100,
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: '上下架状态',
      dataIndex: 'shelfStatus',
      key: 'shelfStatus',
      width: 108,
      render: (st: number) =>
        st === 1 ? <Tag color="success">已上架</Tag> : <Tag color="default">已下架</Tag>,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 170,
    },
    {
      title: '操作',
      key: 'action',
      width: 280,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small" wrap>
          {canEdit && (
            <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
              编辑
            </Button>
          )}
          {canShelf && (
            <Button
              type="link"
              size="small"
              loading={shelfLoadingId === record.id}
              icon={record.shelfStatus === 1 ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
              onClick={() => handleShelfChange(record.id, record.shelfStatus === 1 ? 0 : 1)}
            >
              {record.shelfStatus === 1 ? '下架' : '上架'}
            </Button>
          )}
          {canDelete && (
            <Button type="link" size="small" danger onClick={() => handleDelete(record.id)}>
              删除
            </Button>
          )}
        </Space>
      ),
    },
  ];

  if (!canList) {
    return <NoPermissionPage />;
  }

  return (
    <Card bordered={false} style={{ minHeight: '100%' }}>
      {/* 基础搜索 */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12, flexWrap: 'wrap' }}>
        <Input
          placeholder="商品名称/编码"
          allowClear
          value={searchParams.keyword}
          onChange={(e) => setSearchParams({ ...searchParams, keyword: e.target.value })}
          onPressEnter={handleSearch}
          style={{ width: 200 }}
        />
        <TreeSelect
          placeholder="商品分类"
          allowClear
          treeData={categoryTree}
          value={searchParams.categoryId}
          onChange={(val) => setSearchParams({ ...searchParams, categoryId: val })}
          style={{ width: 180 }}
          treeDefaultExpandAll
        />
        <Select
          placeholder="品牌"
          allowClear
          style={{ width: 140 }}
          value={searchParams.brandId}
          onChange={(val) => setSearchParams({ ...searchParams, brandId: val })}
        >
          {brandOptions.map((b) => (
            <Option key={b.id} value={b.id}>
              {b.brandName}
            </Option>
          ))}
        </Select>
        <Select
          placeholder="上架状态"
          allowClear
          style={{ width: 120 }}
          value={searchParams.shelfStatus}
          onChange={(val) => setSearchParams({ ...searchParams, shelfStatus: val })}
        >
          <Option value={1}>已上架</Option>
          <Option value={0}>已下架</Option>
        </Select>
        <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
          搜索
        </Button>
        <Button icon={<ReloadOutlined />} onClick={handleReset}>
          重置
        </Button>
        <Button type="link" onClick={() => setAdvancedOpen(!advancedOpen)}>
          高级搜索 {advancedOpen ? <UpOutlined /> : <DownOutlined />}
        </Button>
      </div>

      {/* 高级搜索 */}
      {advancedOpen && (
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={6}>
            <Input
              placeholder="精确商品编码"
              allowClear
              value={searchParams.productCode}
              onChange={(e) => setSearchParams({ ...searchParams, productCode: e.target.value })}
            />
          </Col>
          <Col span={6}>
            <InputNumber
              placeholder="最低价"
              min={0}
              style={{ width: '100%' }}
              value={searchParams.minPrice}
              onChange={(val) => setSearchParams({ ...searchParams, minPrice: val ?? undefined })}
            />
          </Col>
          <Col span={6}>
            <InputNumber
              placeholder="最高价"
              min={0}
              style={{ width: '100%' }}
              value={searchParams.maxPrice}
              onChange={(val) => setSearchParams({ ...searchParams, maxPrice: val ?? undefined })}
            />
          </Col>
        </Row>
      )}

      {/* 工具栏 */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        {canAdd && (
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新增商品
          </Button>
        )}
        {canBatchDelete && (
          <Button
            type="primary"
            danger
            icon={<DeleteOutlined />}
            disabled={selectedRowKeys.length === 0}
            onClick={handleBatchDelete}
          >
            批量删除
          </Button>
        )}
        {canBatchShelf && (
          <>
            <Button
              icon={<ArrowUpOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={() => handleBatchShelf(1)}
            >
              批量上架
            </Button>
            <Button
              icon={<ArrowDownOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={() => handleBatchShelf(0)}
            >
              批量下架
            </Button>
          </>
        )}
        {selectedRowKeys.length > 0 && <Text type="secondary">已选 {selectedRowKeys.length} 项</Text>}
      </div>

      <Table<Product>
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={products}
        scroll={{ x: 2200 }}
        onChange={handleTableChange}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />

      <Modal
        title={editingProduct ? '编辑商品' : '新增商品'}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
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
                const next = fl.map((f) => ({
                  ...f,
                  url: f.url || (f.response as string),
                }));
                setFileList(next);
                form.setFieldValue(
                  'images',
                  next.map((f) => f.url).filter(Boolean)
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
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="productCode" label="商品编码">
                <Input placeholder="请输入商品编码" disabled={!!editingProduct} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="barCode" label="条码">
                <Input placeholder="请输入条码" />
              </Form.Item>
            </Col>
          </Row>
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
                <InputNumber min={0} precision={2} style={{ width: '100%' }} addonBefore="¥" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="salePrice" label="售价" rules={[{ required: true, message: '请输入售价' }]}>
                <InputNumber min={0} precision={2} style={{ width: '100%' }} addonBefore="¥" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="showcasePosition" label="橱窗位置">
                <Input placeholder="如：A区-01" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="stock" label="当前库存">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="stockWarn" label="库存预警值">
                <InputNumber min={0} style={{ width: '100%' }} placeholder="低于此值预警" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="sort" label="排序">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="shelfStatus" label="上架状态" valuePropName="checked">
            <Switch checkedChildren="上架" unCheckedChildren="下架" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default ProductListPage;
