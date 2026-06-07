import { useEffect, useState } from 'react';
import { Form, Modal, message } from 'antd';
import { goodsProductApi, notifyApiError, orderListApi, orderRefundApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { buildTimeRange, canOrderCancel, canOrderPay, canOrderReceive, canOrderRefund } from '../../shared/utils';
import type { GoodsOption, OrderItem, OrderSearchParams } from '../types';
import { initialOrderSearchParams } from '../types';
import { normalizeProduct } from '@/views/goods/product/utils';
import { calcOrderAmount, normalizeOrder } from '../utils';

export function useOrderListPage() {
  const canList = usePermission(PERMISSIONS.ORDER_LIST.LIST);
  const canAdd = usePermission(PERMISSIONS.ORDER_LIST.ADD);
  const canPay = usePermission(PERMISSIONS.ORDER_LIST.PAY);
  const canCancel = usePermission(PERMISSIONS.ORDER_LIST.CANCEL);
  const canReceive = usePermission(PERMISSIONS.ORDER_LIST.RECEIVE);
  const canRefund = usePermission(PERMISSIONS.ORDER_REFUND.APPLY);
  const [list, setList] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<OrderSearchParams>(initialOrderSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [saveLoading, setSaveLoading] = useState(false);
  const [goodsOptions, setGoodsOptions] = useState<GoodsOption[]>([]);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailData, setDetailData] = useState<Record<string, unknown> | null>(null);

  const [refundModalOpen, setRefundModalOpen] = useState(false);
  const [refundingRow, setRefundingRow] = useState<OrderItem | null>(null);
  const [refundForm] = Form.useForm();
  const [refundSaveLoading, setRefundSaveLoading] = useState(false);

  const loadGoodsOptions = async () => {
    try {
      const res: any = await goodsProductApi.getList({ pageNum: 1, pageSize: 500, shelfStatus: 1 });
      if (res?.code === 200) {
        const records = res.data?.records || [];
        setGoodsOptions(
          records.map((row: Record<string, unknown>) => {
            const p = normalizeProduct(row);
            return {
              label: p.productName,
              value: p.id,
              goodsName: p.productName,
              costPrice: p.costPrice ?? 0,
              salePrice: p.salePrice ?? 0,
            };
          })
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
      const pageData = res.data;
      setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeOrder(row)));
      setPagination({
        current: Number(pageData.current) || pageNum,
        pageSize: Number(pageData.size) || pageSize,
        total: Number(pageData.total) || 0,
      });
    } catch (err: unknown) {
      notifyApiError(err, '加载订单列表失败');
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

  const applyGoodsToForm = (goodsId: string) => {
    const opt = goodsOptions.find((g) => g.value === goodsId);
    if (!opt) return;
    const buyQty = Number(form.getFieldValue('buyQty')) || 1;
    form.setFieldsValue({
      costPrice: opt.costPrice,
      salePrice: opt.salePrice,
      orderAmount: calcOrderAmount(opt.salePrice, buyQty),
    });
  };

  const handleGoodsChange = (goodsId: string) => {
    applyGoodsToForm(goodsId);
  };

  const handleBuyQtyChange = () => {
    const goodsId = form.getFieldValue('goodsId');
    if (goodsId) applyGoodsToForm(goodsId);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const opt = goodsOptions.find((g) => g.value === values.goodsId);
      setSaveLoading(true);
      const salePrice = Number(values.salePrice ?? opt?.salePrice ?? 0);
      const buyQty = Number(values.buyQty) || 1;
      await orderListApi.create({
        userName: values.userName,
        goodsId: values.goodsId,
        goodsName: opt?.goodsName || '',
        costPrice: Number(values.costPrice ?? opt?.costPrice ?? 0),
        salePrice,
        buyQty,
        orderAmount: calcOrderAmount(salePrice, buyQty),
        remark: values.remark,
      });
      message.success('订单创建成功');
      setModalVisible(false);
      loadList(1, pagination.pageSize);
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      notifyApiError(err, '创建失败');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleConfirmPay = (record: OrderItem) => {
    Modal.confirm({
      title: '确认支付',
      content: `确定支付订单「${record.orderNo}」吗？支付后订单将进入待发货状态。`,
      onOk: async () => {
        try {
          await orderListApi.confirmPay(record.id);
          message.success('支付成功');
          loadList();
        } catch (err: unknown) {
          notifyApiError(err, '操作失败');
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
        try {
          await orderListApi.cancel(record.id);
          message.success('订单已取消');
          loadList();
        } catch (err: unknown) {
          notifyApiError(err, '取消失败');
        }
      },
    });
  };

  const handleConfirmReceive = (record: OrderItem) => {
    Modal.confirm({
      title: '确认收货',
      content: `确定将订单「${record.orderNo}」标记为已收货吗？`,
      onOk: async () => {
        try {
          await orderListApi.confirmReceive(record.id);
          message.success('确认收货成功');
          loadList();
        } catch (err: unknown) {
          notifyApiError(err, '操作失败');
        }
      },
    });
  };

  const handleViewDetail = (record: OrderItem) => {
    setDetailData({ ...record });
    setDetailOpen(true);
  };

  const handleApplyRefund = (record: OrderItem) => {
    setRefundingRow(record);
    refundForm.setFieldsValue({
      refundAmount: record.orderAmount,
      remark: undefined,
    });
    setRefundModalOpen(true);
  };

  const handleSaveRefund = async () => {
    if (!refundingRow) return;
    try {
      const values = await refundForm.validateFields();
      setRefundSaveLoading(true);
      await orderRefundApi.create({
        orderId: refundingRow.id,
        refundAmount: Number(values.refundAmount),
        remark: values.remark,
      });
      message.success('退款申请已提交，请至退款管理审核');
      setRefundModalOpen(false);
      loadList();
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'errorFields' in err) return;
      notifyApiError(err, '发起退款失败');
    } finally {
      setRefundSaveLoading(false);
    }
  };

  const canPayRecord = (record: OrderItem) => canOrderPay(record.orderStatus);
  const canCancelRecord = (record: OrderItem) => canOrderCancel(record.orderStatus);
  const canReceiveRecord = (record: OrderItem) => canOrderReceive(record.orderStatus);
  const canRefundRecord = (record: OrderItem) => canOrderRefund(record.orderStatus);

  return {
    canList,
    canAdd,
    canPay,
    canCancel,
    canReceive,
    canRefund,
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
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    handleAdd,
    handleGoodsChange,
    handleBuyQtyChange,
    handleSave,
    handleConfirmPay,
    handleCancel,
    handleConfirmReceive,
    handleApplyRefund,
    handleSaveRefund,
    handleViewDetail,
    canPayRecord,
    canCancelRecord,
    canReceiveRecord,
    canRefundRecord,
    refundModalOpen,
    setRefundModalOpen,
    refundingRow,
    refundForm,
    refundSaveLoading,
  };
}
