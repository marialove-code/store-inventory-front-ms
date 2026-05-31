import { useEffect, useState } from 'react';
import { Form, message } from 'antd';
import { orderDeliveryApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { buildTimeRange, canOrderDelivery } from '../../shared/utils';
import type { DeliveryOrderItem, DeliverySearchParams } from '../types';
import { initialDeliverySearchParams } from '../types';
import { normalizeDeliveryOrder } from '../utils';

export function useOrderDeliveryPage() {
  const canList = usePermission(PERMISSIONS.ORDER_DELIVERY.LIST);
  const canDelivery = usePermission(PERMISSIONS.ORDER_DELIVERY.DELIVERY);

  const [list, setList] = useState<DeliveryOrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<DeliverySearchParams>(initialDeliverySearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [deliveryModalOpen, setDeliveryModalOpen] = useState(false);
  const [deliveryRow, setDeliveryRow] = useState<DeliveryOrderItem | null>(null);
  const [deliveryForm] = Form.useForm();
  const [saveLoading, setSaveLoading] = useState(false);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailData, setDetailData] = useState<DeliveryOrderItem | null>(null);

  const loadList = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    paramsOverride?: DeliverySearchParams
  ) => {
    const query = paramsOverride ?? searchParams;
    const time = buildTimeRange(query.timeRange);
    setLoading(true);
    try {
      const res: any = await orderDeliveryApi.getList({
        orderNo: query.orderNo || undefined,
        ...time,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeDeliveryOrder(row)));
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取待发货列表失败');
      }
    } catch {
      message.error('加载待发货列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canList) loadList(1, pagination.pageSize);
  }, [canList]);

  const handleSearch = () => loadList(1, pagination.pageSize);
  const handleReset = () => {
    setSearchParams(initialDeliverySearchParams);
    loadList(1, pagination.pageSize, initialDeliverySearchParams);
  };
  const handleTableChange = (page: number, pageSize: number) => {
    setPagination((p) => ({ ...p, current: page, pageSize }));
    loadList(page, pageSize);
  };

  const handleOpenDelivery = (record: DeliveryOrderItem) => {
    setDeliveryRow(record);
    deliveryForm.resetFields();
    setDeliveryModalOpen(true);
  };

  const handleSaveDelivery = async () => {
    if (!deliveryRow) return;
    try {
      const values = await deliveryForm.validateFields();
      setSaveLoading(true);
      const res: any = await orderDeliveryApi.delivery(deliveryRow.id, {
        logisticsNo: values.logisticsNo,
        remark: values.remark,
      });
      if (res?.code === 200) {
        message.success('发货成功');
        setDeliveryModalOpen(false);
        loadList();
      } else {
        message.error(res?.message || '发货失败');
      }
    } catch {
      /* 校验失败 */
    } finally {
      setSaveLoading(false);
    }
  };

  const handleViewDetail = (record: DeliveryOrderItem) => {
    setDetailData(record);
    setDetailOpen(true);
  };

  const canDeliveryRecord = (record: DeliveryOrderItem) => canOrderDelivery(record.orderStatus);

  return {
    canList,
    canDelivery,
    list,
    loading,
    searchParams,
    setSearchParams,
    pagination,
    deliveryModalOpen,
    setDeliveryModalOpen,
    deliveryRow,
    deliveryForm,
    saveLoading,
    detailOpen,
    setDetailOpen,
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    handleOpenDelivery,
    handleSaveDelivery,
    handleViewDetail,
    canDeliveryRecord,
  };
}
