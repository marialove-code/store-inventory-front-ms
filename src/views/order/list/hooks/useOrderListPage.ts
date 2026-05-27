import { useEffect, useState } from 'react';
import { Form, Modal, message } from 'antd';
import { goodsProductApi, orderListApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { ORDER_STATUS } from '../../shared/constants';
import { buildTimeRange } from '../../shared/utils';
import type { GoodsOption, OrderItem, OrderSearchParams } from '../types';
import { initialOrderSearchParams } from '../types';
import { normalizeOrder } from '../utils';

export function useOrderListPage() {
  const canList = usePermission(PERMISSIONS.ORDER_LIST.LIST);
  const canAdd = usePermission(PERMISSIONS.ORDER_LIST.ADD);
  const canPay = usePermission(PERMISSIONS.ORDER_LIST.PAY);
  const canCancel = usePermission(PERMISSIONS.ORDER_LIST.CANCEL);
  const canDetail = usePermission(PERMISSIONS.ORDER_LIST.DETAIL);

  const [list, setList] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<OrderSearchParams>(initialOrderSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [saveLoading, setSaveLoading] = useState(false);
  const [goodsOptions, setGoodsOptions] = useState<GoodsOption[]>([]);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState<Record<string, unknown> | null>(null);

  const loadGoodsOptions = async () => {
    try {
      const res: any = await goodsProductApi.getList({ pageNum: 1, pageSize: 500, shelfStatus: 1 });
      if (res?.code === 200) {
        const records = res.data?.records || [];
        setGoodsOptions(
          records.map((p: Record<string, unknown>) => ({
            label: String(p.productName ?? p.goodsName ?? ''),
            value: String(p.id ?? ''),
            goodsName: String(p.productName ?? p.goodsName ?? ''),
            price: Number(p.actualSalePrice ?? p.salePrice ?? 0),
          }))
        );
      }
    } catch {
      /* ignore */
    }
  };

  const loadList = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    paramsOverride?: OrderSearchParams
  ) => {
    const query = paramsOverride ?? searchParams;
    const time = buildTimeRange(query.timeRange);
    setLoading(true);
    try {
      const res: any = await orderListApi.getList({
        orderNo: query.orderNo || undefined,
        goodsName: query.goodsName || undefined,
        orderStatus: query.orderStatus || undefined,
        ...time,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeOrder(row)));
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取订单列表失败');
      }
    } catch {
      message.error('加载订单列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canList) return;
    loadList(1, pagination.pageSize);
    if (canAdd) loadGoodsOptions();
  }, [canList, canAdd]);

  const handleSearch = () => loadList(1, pagination.pageSize);
  const handleReset = () => {
    setSearchParams(initialOrderSearchParams);
    loadList(1, pagination.pageSize, initialOrderSearchParams);
  };
  const handleTableChange = (page: number, pageSize: number) => {
    setPagination((p) => ({ ...p, current: page, pageSize }));
    loadList(page, pageSize);
  };

  const handleAdd = () => {
    form.resetFields();
    setModalVisible(true);
  };

  const handleGoodsChange = (goodsId: string) => {
    const opt = goodsOptions.find((g) => g.value === goodsId);
    if (!opt) return;
    const buyQty = form.getFieldValue('buyQty') || 1;
    if (opt.price) {
      form.setFieldsValue({ orderAmount: Number((opt.price * buyQty).toFixed(2)) });
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const opt = goodsOptions.find((g) => g.value === values.goodsId);
      setSaveLoading(true);
      const res: any = await orderListApi.create({
        userName: values.userName,
        goodsId: values.goodsId,
        goodsName: opt?.goodsName || '',
        buyQty: values.buyQty,
        orderAmount: values.orderAmount,
        remark: values.remark,
      });
      if (res?.code === 200) {
        message.success('订单创建成功');
        setModalVisible(false);
        loadList(1, pagination.pageSize);
      } else {
        message.error(res?.message || '创建失败');
      }
    } catch {
      /* 校验失败 */
    } finally {
      setSaveLoading(false);
    }
  };

  const handleConfirmPay = (record: OrderItem) => {
    Modal.confirm({
      title: '确认支付',
      content: `确定将订单「${record.orderNo}」标记为已支付吗？`,
      onOk: async () => {
        const res: any = await orderListApi.confirmPay(record.id);
        if (res?.code === 200) {
          message.success('支付成功');
          loadList();
        } else {
          message.error(res?.message || '操作失败');
        }
      },
    });
  };

  const handleCancel = (record: OrderItem) => {
    Modal.confirm({
      title: '取消订单',
      content: `确定取消订单「${record.orderNo}」吗？`,
      okType: 'danger',
      onOk: async () => {
        const res: any = await orderListApi.cancel(record.id);
        if (res?.code === 200) {
          message.success('订单已取消');
          loadList();
        } else {
          message.error(res?.message || '取消失败');
        }
      },
    });
  };

  const handleViewDetail = async (record: OrderItem) => {
    setDetailOpen(true);
    setDetailData(null);
    setDetailLoading(true);
    try {
      const res: any = await orderListApi.getDetail(record.id);
      if (res?.code === 200) {
        setDetailData(res.data);
      } else {
        message.error(res?.message || '获取详情失败');
        setDetailOpen(false);
      }
    } catch {
      message.error('获取详情失败');
      setDetailOpen(false);
    } finally {
      setDetailLoading(false);
    }
  };

  const canPayRecord = (record: OrderItem) =>
    record.orderStatus === ORDER_STATUS.PENDING_PAY;
  const canCancelRecord = (record: OrderItem) =>
    record.orderStatus === ORDER_STATUS.PENDING_PAY || record.orderStatus === ORDER_STATUS.PAID;

  return {
    canList,
    canAdd,
    canPay,
    canCancel,
    canDetail,
    list,
    loading,
    searchParams,
    setSearchParams,
    pagination,
    modalVisible,
    setModalVisible,
    form,
    saveLoading,
    goodsOptions,
    detailOpen,
    setDetailOpen,
    detailLoading,
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    handleAdd,
    handleGoodsChange,
    handleSave,
    handleConfirmPay,
    handleCancel,
    handleViewDetail,
    canPayRecord,
    canCancelRecord,
  };
}
