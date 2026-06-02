import { useState, useEffect } from 'react';
import { message } from 'antd';
import { shopRecordApi } from '@/api';
import type { ShopSaleRecord } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import { initialRecordSearchParams } from '../types';
import type { RecordSearchParams } from '../types';

export function useRecordPage() {
  const canList = usePermission(PERMISSIONS.SHOP_RECORD.LIST);
  const [records, setRecords] = useState<ShopSaleRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<RecordSearchParams>(initialRecordSearchParams);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const loadRecords = async (pageNum = 1, pageSize = 10, timeFilter = searchParams.timeFilter) => {
      setLoading(true);
      try {
        const res = await shopRecordApi.getList({
          pageNum,
          pageSize,
          timeFilter: timeFilter === 'all' ? undefined : timeFilter,
        });
        if (res?.code === 200) {
          const pageData = res.data;
          setRecords(pageData.records || []);
          setPagination({
            current: Number(pageData.current) || pageNum,
            pageSize: Number(pageData.size) || pageSize,
            total: Number(pageData.total) || 0,
          });
        } else {
          message.error(res?.message || '获取销售记录失败');
        }
      } catch {
        message.error('加载销售记录失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (canList) loadRecords();
  }, [canList]);

  const handleSearch = () => loadRecords(1, pagination.pageSize, searchParams.timeFilter);

  const handleReset = () => {
    setSearchParams(initialRecordSearchParams);
    loadRecords(1, pagination.pageSize, 'all');
  };

  return {
    canList,
    records,
    loading,
    searchParams,
    setSearchParams,
    pagination,
    loadRecords,
    handleSearch,
    handleReset,
  };
}
