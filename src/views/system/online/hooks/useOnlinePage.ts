import { useState, useEffect, useRef } from 'react';
import { message, Modal } from 'antd';
import { onlineApi } from '@/api';
import { usePermission } from '@/hooks';
import { PERMISSIONS } from '@/constants';
import type { OnlineUser, RedisMonitorVO, RedisKeyVO } from '../types';

export function useOnlinePage() {
  const canList = usePermission(PERMISSIONS.ONLINE_USER.LIST);
  const canForceLogout = usePermission(PERMISSIONS.ONLINE_USER.FORCE_LOGOUT);
  const canRedisList = usePermission(PERMISSIONS.ONLINE_USER.REDIS_LIST);
  const canRedisDelete = usePermission(PERMISSIONS.ONLINE_USER.REDIS_DELETE);

  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const [redisInfo, setRedisInfo] = useState<RedisMonitorVO>({
    connectStatus: '加载中',
    onlineUserCount: 0,
    usedMemory: '0B',
    totalKey: 0,
  });
  const [redisKeyList, setRedisKeyList] = useState<RedisKeyVO[]>([]);
  const [redisSearch, setRedisSearch] = useState('');
  const [redisLoading, setRedisLoading] = useState(false);
  const [redisPagination, setRedisPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const dataFetchedRef = useRef(false);

  const loadOnlineUsers = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res: any = await onlineApi.getList({
        keyword: searchParams.keyword,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setOnlineUsers(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      } else {
        message.error(res?.message || '获取在线用户失败');
      }
    } catch (err: any) {
      message.error('加载失败');
    } finally {
      setLoading(false);
    }
  };

  const loadRedisInfo = async () => {
    if (!canRedisList) return;

    try {
      const res: any = await onlineApi.getRedisInfo();
      if (res?.code === 200) {
        setRedisInfo(res.data);
      }
    } catch (err) {
      setRedisInfo({
        connectStatus: '连接异常',
        onlineUserCount: 0,
        usedMemory: '0B',
        totalKey: 0,
      });
    }
  };

  const loadRedisPage = async (pageNum = 1, pageSize = 10) => {
    if (!canRedisList) return;

    setRedisLoading(true);
    try {
      const res: any = await onlineApi.getRedisPage({
        keyword: redisSearch,
        pageNum,
        pageSize,
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setRedisKeyList(pageData.records || []);
        setRedisPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0,
        });
      }
    } catch (err) {
      message.error('加载失败');
    } finally {
      setRedisLoading(false);
    }
  };

  const deleteRedisKey = async (key: string) => {
    if (!canRedisDelete) {
      message.warning('无删除权限');
      return;
    }

    Modal.confirm({
      title: '删除 Key',
      content: `确定要删除 Key：${key} 吗？`,
      okType: 'danger',
      onOk: async () => {
        try {
          await onlineApi.deleteRedisKey(key);
          message.success('删除成功');
          loadRedisPage(redisPagination.current, redisPagination.pageSize);
          loadRedisInfo();
          loadOnlineUsers(pagination.current, pagination.pageSize);
        } catch (err) {
          message.error('删除失败');
        }
      },
    });
  };

  useEffect(() => {
    if (!canList) return;
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadOnlineUsers();
    loadRedisInfo();
    loadRedisPage();
  }, [canList]);

  const handleSearch = () => {
    loadOnlineUsers(1, pagination.pageSize);
  };

  const handleReset = () => {
    setSearchParams({ keyword: '' });
    loadOnlineUsers(1, pagination.pageSize);
  };

  const handleRedisSearch = () => {
    loadRedisPage(1, redisPagination.pageSize);
  };

  const handleRedisReset = () => {
    setRedisSearch('');
    setTimeout(() => loadRedisPage(1, redisPagination.pageSize), 0);
  };

  const handleForceLogout = (tokenKey: string) => {
    if (!canForceLogout) {
      message.warning('无强制下线权限');
      return;
    }

    Modal.confirm({
      title: '强制下线',
      content: '确定要将该用户强制下线吗？',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await onlineApi.kick(tokenKey);
          message.success('已强制下线');
          loadOnlineUsers(pagination.current, pagination.pageSize);
          loadRedisInfo();
          loadRedisPage(redisPagination.current, redisPagination.pageSize);
        } catch (err: any) {
          message.error('操作失败');
        }
      },
    });
  };

  return {
    canList,
    canForceLogout,
    canRedisList,
    canRedisDelete,
    onlineUsers,
    loading,
    searchParams,
    setSearchParams,
    pagination,
    redisInfo,
    redisKeyList,
    redisSearch,
    setRedisSearch,
    redisLoading,
    redisPagination,
    loadOnlineUsers,
    loadRedisPage,
    handleSearch,
    handleReset,
    handleRedisSearch,
    handleRedisReset,
    handleForceLogout,
    deleteRedisKey,
  };
}
