import React, { useState, useEffect } from 'react';
import { message, Modal, Form, Upload } from 'antd';
import type { TableProps } from 'antd/es/table';
import type { UploadFile, UploadProps } from 'antd';
import { goodsProductApi, goodsBrandApi, goodsCategoryApi, notifyApiError } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { resolveUploadUrl } from '@/utils/common';
import { parseFilenameFromDisposition, saveBlobAsFile, tryParseBlobError } from '@/utils/common';
import { IMG_MAX_SIZE } from '../constants';
import type { Product, CategoryTreeNode, BrandOption, ProductSearchParams } from '../types';
import { initialProductSearchParams } from '../types';
import {
  normalizeProduct,
  buildProductPayload,
  getProductImageList,
  findCategoryNameInTree,
  findBrandName,
} from '../utils';

export function useProductPage() {
  const canList = usePermission(PERMISSIONS.GOODS_PRODUCT.LIST);
  const canAdd = usePermission(PERMISSIONS.GOODS_PRODUCT.ADD);
  const canEdit = usePermission(PERMISSIONS.GOODS_PRODUCT.EDIT);
  const canDelete = usePermission(PERMISSIONS.GOODS_PRODUCT.DELETE);
  const canBatchDelete = usePermission(PERMISSIONS.GOODS_PRODUCT.BATCH_DELETE);
  const canShelf = usePermission(PERMISSIONS.GOODS_PRODUCT.SHELF);
  const canBatchShelf = usePermission(PERMISSIONS.GOODS_PRODUCT.BATCH_SHELF);
  const canImport = usePermission(PERMISSIONS.GOODS_PRODUCT.IMPORT);
  const canExport = usePermission(PERMISSIONS.GOODS_PRODUCT.EXPORT);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [shelfLoadingId, setShelfLoadingId] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [categoryTree, setCategoryTree] = useState<CategoryTreeNode[]>([]);
  const [brandOptions, setBrandOptions] = useState<BrandOption[]>([]);

  const [searchParams, setSearchParams] = useState<ProductSearchParams>(initialProductSearchParams);

  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  const [sorter, setSorter] = useState<{ field?: string; order?: 'ascend' | 'descend' }>({});
  /** 语义搜结果覆盖表格时为 true，分页/筛选应先退出该模式 */
  const [semanticOverride, setSemanticOverride] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [exportLoading, setExportLoading] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importUploading, setImportUploading] = useState(false);
  const [templateLoading, setTemplateLoading] = useState(false);

  /** 商品表单仅展示启用中的分类（父级禁用则整棵子树不可选） */
  const convertCategoryTree = (nodes: any[]): CategoryTreeNode[] =>
    nodes
      .filter((node) => node.status === 1)
      .map((node) => ({
        title: node.categoryName,
        value: node.id,
        key: node.id,
        children: node.children?.length ? convertCategoryTree(node.children) : undefined,
      }));

  const loadFilterOptions = async () => {
    try {
      const [catRes, brandRes]: any[] = await Promise.all([
        goodsCategoryApi.getTree(),
        goodsBrandApi.listAll(),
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

      const res: any = await goodsProductApi.getList({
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
      });

      const pageData = res.data;
      setProducts((pageData.records || []).map((row: Record<string, unknown>) => normalizeProduct(row)));
      setPagination({
        current: Number(pageData.current) || pageNum,
        pageSize: Number(pageData.size) || pageSize,
        total: Number(pageData.total) || 0,
      });
    } catch (err: unknown) {
      console.error(err);
      notifyApiError(err, '加载商品列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    loadFilterOptions();
    loadProducts();
  }, [canList]);

  const handleSearch = () => {
    setSemanticOverride(false);
    loadProducts(1, pagination.pageSize);
  };

  const handleReset = () => {
    setSearchParams(initialProductSearchParams());
    setSelectedRowKeys([]);
    setSorter({});
    setSemanticOverride(false);
    loadProducts(1, pagination.pageSize);
  };

  /** 智搜 V2：用保序商品列表覆盖表格（单页展示命中） */
  const applySemanticProducts = (rows: Product[], _insight: string) => {
    setSemanticOverride(true);
    setProducts(rows);
    setSelectedRowKeys([]);
    setPagination({
      current: 1,
      pageSize: Math.max(rows.length, 10),
      total: rows.length,
    });
  };

  const clearSemanticOverride = () => {
    if (!semanticOverride) return;
    setSemanticOverride(false);
    loadProducts(1, pagination.pageSize);
  };

  const handleTableChange: TableProps<Product>['onChange'] = (pag, _filters, sorterInfo) => {
    if (semanticOverride) {
      // 语义结果集不分页回库；用户改页码时退回普通列表
      setSemanticOverride(false);
    }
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
    form.setFieldsValue({ shelfStatus: true, sort: 0, stock: 0, stockWarn: 0 });
    setFileList([]);
    setModalVisible(true);
  };

  const handleEdit = (record: Product) => {
    setEditingProduct(record);
    const images = getProductImageList(record);
    form.setFieldsValue({
      productName: record.productName,
      specModel: record.specModel,
      productCode: record.productCode,
      categoryId: record.categoryId,
      brandId: record.brandId,
      supplierName: record.supplierName,
      unit: record.unit,
      costPrice: record.costPrice,
      salePrice: record.salePrice,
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
        url: resolveUploadUrl(url) || url,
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
      const res: any = await goodsProductApi.uploadImage(formData);
      const path = res.data || res;
      onSuccess?.(path);
    } catch (err: unknown) {
      onError?.(err as Error);
      notifyApiError(err, '图片上传失败');
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const imageUrls = fileList.map((f) => f.url || (f.response as string)).filter(Boolean);
      const submitData = buildProductPayload(
        {
          ...values,
          categoryName:
            findCategoryNameInTree(categoryTree, values.categoryId) ?? editingProduct?.categoryName,
          brandName: findBrandName(brandOptions, values.brandId) ?? editingProduct?.brandName,
        },
        imageUrls,
        !!editingProduct
      );

      if (editingProduct) {
        await goodsProductApi.update(editingProduct.id, submitData);
        message.success('编辑成功');
      } else {
        await goodsProductApi.create(submitData);
        message.success('新增成功');
      }
      setModalVisible(false);
      loadProducts(pagination.current, pagination.pageSize);
    } catch (err: unknown) {
      notifyApiError(err, editingProduct ? '编辑失败' : '新增失败');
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
          await goodsProductApi.remove(id);
          message.success('删除成功');
          loadProducts(pagination.current, pagination.pageSize);
        } catch (err: unknown) {
          notifyApiError(err, '删除失败');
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
          await goodsProductApi.batchRemove(selectedRowKeys as string[]);
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadProducts(1, pagination.pageSize);
        } catch (err: unknown) {
          notifyApiError(err, '批量删除失败');
        }
      },
    });
  };

  const handleShelfChange = async (id: string, shelfStatus: number) => {
    try {
      setShelfLoadingId(id);
      await goodsProductApi.updateShelf(id, shelfStatus);
      message.success(shelfStatus === 1 ? '已上架' : '已下架');
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, shelfStatus } : p)));
    } catch (err: unknown) {
      notifyApiError(err, '上下架操作失败');
    } finally {
      setShelfLoadingId('');
    }
  };

  /** 当前列表筛选条件（导出「全部」时传给后端，与列表查询一致） */
  const getListFilterParams = () => ({
    keyword: searchParams.keyword || undefined,
    categoryId: searchParams.categoryId,
    brandId: searchParams.brandId,
    shelfStatus: searchParams.shelfStatus,
    minPrice: searchParams.minPrice,
    maxPrice: searchParams.maxPrice,
    productCode: searchParams.productCode || undefined,
  });

  const handleExport = async () => {
    const hasSelection = selectedRowKeys.length > 0;
    setExportLoading(true);
    try {
      const res = await goodsProductApi.exportExcel(
        hasSelection
          ? { ids: selectedRowKeys as string[] }
          : getListFilterParams()
      );
      const blob = res.data as Blob;
      const errMsg = await tryParseBlobError(blob);
      if (errMsg) {
        message.error(errMsg);
        return;
      }
      const filename = parseFilenameFromDisposition(
        res.headers['content-disposition'],
        hasSelection ? '商品导出_选中.xlsx' : '商品导出_全部.xlsx'
      );
      saveBlobAsFile(blob, filename);
      message.success(hasSelection ? `已导出选中的 ${selectedRowKeys.length} 条` : '已导出全部商品（按当前筛选条件）');
    } catch (err: unknown) {
      notifyApiError(err, '导出失败');
    } finally {
      setExportLoading(false);
    }
  };

  const handleDownloadTemplate = async () => {
    setTemplateLoading(true);
    try {
      const res = await goodsProductApi.downloadImportTemplate();
      const blob = res.data as Blob;
      const errMsg = await tryParseBlobError(blob);
      if (errMsg) {
        message.error(errMsg);
        return;
      }
      const filename = parseFilenameFromDisposition(res.headers['content-disposition'], '商品导入模板.xlsx');
      saveBlobAsFile(blob, filename);
      message.success('模板下载成功');
    } catch (err: unknown) {
      notifyApiError(err, '模板下载失败');
    } finally {
      setTemplateLoading(false);
    }
  };

  const handleImportUpload: UploadProps['customRequest'] = async ({ file, onSuccess, onError }) => {
    const formData = new FormData();
    formData.append('file', file as File);
    setImportUploading(true);
    try {
      const res: any = await goodsProductApi.importExcel(formData);
      onSuccess?.(res);
      const data = res.data || {};
      const successCount = data.successCount ?? data.success ?? 0;
      const failCount = data.failCount ?? data.fail ?? 0;
      if (failCount > 0) {
        message.warning(`导入完成：成功 ${successCount} 条，失败 ${failCount} 条`);
      } else {
        message.success(`导入成功，共 ${successCount} 条`);
      }
      setImportModalOpen(false);
      loadProducts(1, pagination.pageSize);
    } catch (err: unknown) {
      onError?.(err as Error);
      notifyApiError(err, '导入失败');
    } finally {
      setImportUploading(false);
    }
  };

  const beforeImportUpload: UploadProps['beforeUpload'] = (file) => {
    const name = file.name.toLowerCase();
    if (!name.endsWith('.xlsx') && !name.endsWith('.xls')) {
      message.error('请上传 Excel 文件（.xlsx / .xls）');
      return Upload.LIST_IGNORE;
    }
    return true;
  };

  const handleBatchShelf = (shelfStatus: number) => {
    const label = shelfStatus === 1 ? '上架' : '下架';
    Modal.confirm({
      title: `批量${label}`,
      content: `确定将选中的 ${selectedRowKeys.length} 个商品${label}吗？`,
      onOk: async () => {
        try {
          await goodsProductApi.batchUpdateShelf(selectedRowKeys as string[], shelfStatus);
          message.success(`批量${label}成功`);
          setSelectedRowKeys([]);
          loadProducts(pagination.current, pagination.pageSize);
        } catch (err: unknown) {
          notifyApiError(err, `批量${label}失败`);
        }
      },
    });
  };

  return {
    canList,
    canAdd,
    canEdit,
    canDelete,
    canBatchDelete,
    canShelf,
    canBatchShelf,
    canImport,
    canExport,
    products,
    loading,
    shelfLoadingId,
    selectedRowKeys,
    setSelectedRowKeys,
    advancedOpen,
    setAdvancedOpen,
    categoryTree,
    brandOptions,
    searchParams,
    setSearchParams,
    setSorter,
    pagination,
    modalVisible,
    setModalVisible,
    editingProduct,
    form,
    fileList,
    setFileList,
    exportLoading,
    importModalOpen,
    setImportModalOpen,
    importUploading,
    templateLoading,
    handleSearch,
    handleReset,
    applySemanticProducts,
    clearSemanticOverride,
    semanticOverride,
    handleTableChange,
    handleAdd,
    handleEdit,
    handleSave,
    handleDelete,
    handleBatchDelete,
    handleShelfChange,
    handleExport,
    handleDownloadTemplate,
    handleImportUpload,
    beforeImportUpload,
    beforeImageUpload,
    customImageUpload,
    handleBatchShelf,
  };
}
