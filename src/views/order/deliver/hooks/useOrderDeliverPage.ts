import { useEffect, useState } from 'react';
import { Form, message } from 'antd';
import { orderDeliverApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { ORDER_STATUS } from '../../shared/constants';
import { buildTimeRange } from '../../shared/utils';
import type { DeliverOrderItem, DeliverSearchParams } from '../types';
import { initialDeliverSearchParams } from '../types';
import { normalizeDeliverOrder } from '../utils';

export function useOrderDeliverPage() {
  const canList = usePermission(PERMISSIONS.ORDER_DELIVER.LIST);
  const canDeliver = usePermission(PERMISSIONS.ORDER_DELIVER.DELIVER);
  const canDetail = usePermission(PERMISSIONS.ORDER_DELIVER.DETAIL);

  const [list, setList] = useState<DeliverOrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<DeliverSearchParams>(initialDeliverSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [deliverModalOpen, setDeliverModalOpen] = useState(false);
  const [deliveringRow, setDeliveringRow] = useState<DeliverOrderItem | null>(null);
  const [deliverForm] = Form.useForm();
  const [saveLoading, setSaveLoading] = useState(false);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState<Record<string, unknown> | null>(null);

  const loadList = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    paramsOverride?: DeliverSearchParams
  ) => {
    const query = paramsOverride ?? searchParams;
    const time = buildTimeRange(query.timeRange);
    setLoading(true);
    try {
      const res: any = await orderDeliverApi.getList({
        orderNo: query.orderNo || undefined,
        ...time,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeDeliverOrder(row)));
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
    setSearchParams(initialDeliverSearchParams);
    loadList(1, pagination.pageSize, initialDeliverSearchParams);
  };
  const handleTableChange = (page: number, pageSize: number) => {
    setPagination((p) => ({ ...p, current: page, pageSize }));
    loadList(page, pageSize);
  };

  const handleDeliver = (record: DeliverOrderItem) => {
    setDeliveringRow(record);
    deliverForm.resetFields();
    setDeliverModalOpen(true);
  };

  const handleSaveDeliver = async () => {
    if (!deliveringRow) return;
    try {
      const values = await deliverForm.validateFields();
      setSaveLoading(true);
      const res: any = await orderDeliverApi.deliver(deliveringRow.id, {
        logisticsNo: values.logisticsNo,
        remark: values.remark,
      });
      if (res?.code === 200) {
        message.success('发货成功');
        setDeliverModalOpen(false);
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

  const handleViewDetail = async (record: DeliverOrderItem) => {
    setDetailOpen(true);
    setDetailData(null);
    setDetailLoading(true);
    try {
      const res: any = await orderDeliverApi.getDetail(record.id);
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

  const canDeliverRecord = (record: DeliverOrderItem) => record.orderStatus === ORDER_STATUS.PAID;

  return {
    canList,
    canDeliver,
    canDetail,
    list,
    loading,
    searchParams,
    setSearchParams,
    pagination,
    deliverModalOpen,
    setDeliverModalOpen,
    deliveringRow,
    deliverForm,
    saveLoading,
    detailOpen,
    setDetailOpen,
    detailLoading,
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    handleDeliver,
    handleSaveDeliver,
    handleViewDetail,
    canDeliverRecord,
  };
}
