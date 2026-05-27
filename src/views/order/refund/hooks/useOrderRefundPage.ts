import { useEffect, useState } from 'react';
import { Form, Modal, message } from 'antd';
import { orderRefundApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { REFUND_STATUS } from '../../shared/constants';
import { buildTimeRange } from '../../shared/utils';
import type { AuditAction, RefundItem, RefundSearchParams } from '../types';
import { initialRefundSearchParams } from '../types';
import { normalizeRefund } from '../utils';

export function useOrderRefundPage() {
  const canList = usePermission(PERMISSIONS.ORDER_REFUND.LIST);
  const canApprove = usePermission(PERMISSIONS.ORDER_REFUND.APPROVE);
  const canReject = usePermission(PERMISSIONS.ORDER_REFUND.REJECT);
  const canDetail = usePermission(PERMISSIONS.ORDER_REFUND.DETAIL);

  const [list, setList] = useState<RefundItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<RefundSearchParams>(initialRefundSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [auditAction, setAuditAction] = useState<AuditAction | null>(null);
  const [auditingRow, setAuditingRow] = useState<RefundItem | null>(null);
  const [auditForm] = Form.useForm();
  const [saveLoading, setSaveLoading] = useState(false);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState<Record<string, unknown> | null>(null);

  const loadList = async (
    pageNum = pagination.current,
    pageSize = pagination.pageSize,
    paramsOverride?: RefundSearchParams
  ) => {
    const query = paramsOverride ?? searchParams;
    const time = buildTimeRange(query.timeRange);
    setLoading(true);
    try {
      const res: any = await orderRefundApi.getList({
        orderNo: query.orderNo || undefined,
        refundStatus: query.refundStatus || undefined,
        ...time,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setList((pageData.records || []).map((row: Record<string, unknown>) => normalizeRefund(row)));
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取退款列表失败');
      }
    } catch {
      message.error('加载退款列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canList) loadList(1, pagination.pageSize);
  }, [canList]);

  const handleSearch = () => loadList(1, pagination.pageSize);
  const handleReset = () => {
    setSearchParams(initialRefundSearchParams);
    loadList(1, pagination.pageSize, initialRefundSearchParams);
  };
  const handleTableChange = (page: number, pageSize: number) => {
    setPagination((p) => ({ ...p, current: page, pageSize }));
    loadList(page, pageSize);
  };

  const openAudit = (record: RefundItem, action: AuditAction) => {
    setAuditingRow(record);
    setAuditAction(action);
    auditForm.resetFields();
    setAuditModalOpen(true);
  };

  const handleSaveAudit = async () => {
    if (!auditingRow || !auditAction) return;
    try {
      const values = await auditForm.validateFields();
      setSaveLoading(true);
      const apiFn = auditAction === 'approve' ? orderRefundApi.approve : orderRefundApi.reject;
      const res: any = await apiFn(auditingRow.id, { remark: values.remark });
      if (res?.code === 200) {
        message.success(auditAction === 'approve' ? '退款已通过，库存将自动回滚' : '已拒绝退款');
        setAuditModalOpen(false);
        loadList();
      } else {
        message.error(res?.message || '操作失败');
      }
    } catch {
      /* 校验失败 */
    } finally {
      setSaveLoading(false);
    }
  };

  const handleViewDetail = async (record: RefundItem) => {
    setDetailOpen(true);
    setDetailData(null);
    setDetailLoading(true);
    try {
      const res: any = await orderRefundApi.getDetail(record.id);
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

  const canAuditRecord = (record: RefundItem) => record.refundStatus === REFUND_STATUS.PENDING;

  return {
    canList,
    canApprove,
    canReject,
    canDetail,
    list,
    loading,
    searchParams,
    setSearchParams,
    pagination,
    auditModalOpen,
    setAuditModalOpen,
    auditAction,
    auditingRow,
    auditForm,
    saveLoading,
    detailOpen,
    setDetailOpen,
    detailLoading,
    detailData,
    handleSearch,
    handleReset,
    handleTableChange,
    openAudit,
    handleSaveAudit,
    handleViewDetail,
    canAuditRecord,
  };
}
