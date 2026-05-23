import React, { useState, useEffect, useRef } from 'react';
import {
  Table, Button, Input, message, Modal, Space, Card, Typography, Row, Col, Statistic
} from 'antd';
import {
  SearchOutlined, ReloadOutlined, LogoutOutlined, DatabaseOutlined
} from '@ant-design/icons';
import request from '../../utils/request';

import { usePermission } from '@/hooks/usePermission';
import NoPermissionPage from '@/pages/NoPermissionPage';
import { PERMISSIONS } from '@/constants/permissions'; // 👈 引入权限常量

const { Text } = Typography;

interface OnlineUser {
  tokenKey: string;
  userId: string;
  userName: string;
  nickName: string;
  ipaddr: string;
  browser: string;
  os: string;
  loginTime: string;
  expireTime: string;
}

interface RedisMonitorVO {
  connectStatus: string;
  onlineUserCount: number;
  usedMemory: string;
  totalKey: number;
}

interface RedisKeyVO {
  key: string;
}

const OnlineUserPage: React.FC = () => {
  // ===================== 权限控制 =====================
  const canList = usePermission(PERMISSIONS.ONLINE_USER.LIST);
  const canForceLogout = usePermission(PERMISSIONS.ONLINE_USER.FORCE_LOGOUT);
  const canRedisList = usePermission(PERMISSIONS.ONLINE_USER.REDIS_LIST);
  const canRedisDelete = usePermission(PERMISSIONS.ONLINE_USER.REDIS_DELETE);

  // 无列表权限 → 直接无权限页面
  if (!canList) {
    return <NoPermissionPage />;
  }

  // ===================== 在线用户 =====================
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  // ===================== Redis 面板（分页版） =====================
  const [redisInfo, setRedisInfo] = useState<RedisMonitorVO>({
    connectStatus: '加载中',
    onlineUserCount: 0,
    usedMemory: '0B',
    totalKey: 0
  });
  const [redisKeyList, setRedisKeyList] = useState<RedisKeyVO[]>([]);
  const [redisSearch, setRedisSearch] = useState('');
  const [redisLoading, setRedisLoading] = useState(false);
  const [redisPagination, setRedisPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  const dataFetchedRef = useRef(false);

  // 加载在线用户
  const loadOnlineUsers = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res: any = await request.get('/sys/online/list', {
        params: {
          keyword: searchParams.keyword,
          pageNum,
          pageSize
        }
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setOnlineUsers(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0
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

  // 加载 Redis 监控
  const loadRedisInfo = async () => {
    // 无 Redis 查看权限 → 不加载
    if (!canRedisList) return;

    try {
      const res: any = await request.get('/sys/online/redis/info');
      if (res?.code === 200) {
        setRedisInfo(res.data);
      }
    } catch (err) {
      setRedisInfo({
        connectStatus: '连接异常',
        onlineUserCount: 0,
        usedMemory: '0B',
        totalKey: 0
      });
    }
  };

  // ===================== 🔥 Redis 分页查询 =====================
  const loadRedisPage = async (pageNum = 1, pageSize = 10) => {
    if (!canRedisList) return;

    setRedisLoading(true);
    try {
      const res: any = await request.get('/sys/online/redis/page', {
        params: {
          keyword: redisSearch,
          pageNum,
          pageSize
        }
      });
      if (res?.code === 200) {
        const pageData = res.data;
        setRedisKeyList(pageData.records || []);
        setRedisPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0
        });
      }
    } catch (err) {
      message.error('加载失败');
    } finally {
      setRedisLoading(false);
    }
  };

  // 删除 Redis Key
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
          await request.delete('/sys/online/redis/del', { params: { key } });
          message.success('删除成功');
          loadRedisPage(redisPagination.current, redisPagination.pageSize);
          loadRedisInfo();
          loadOnlineUsers(pagination.current, pagination.pageSize);
        } catch (err) {
          message.error('删除失败');
        }
      }
    });
  };

  // 初始化
  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadOnlineUsers();
    loadRedisInfo();
    loadRedisPage(); // 默认加载第一页
  }, []);

  // 搜索用户
  const handleSearch = () => {
    loadOnlineUsers(1, pagination.pageSize);
  };

  const handleReset = () => {
    setSearchParams({ keyword: '' });
    loadOnlineUsers(1, pagination.pageSize);
  };

  // 搜索 Redis
  const handleRedisSearch = () => {
    loadRedisPage(1, redisPagination.pageSize);
  };

  // 强制下线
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
          await request.delete(`/sys/online/${encodeURIComponent(tokenKey)}`);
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

  // 表格列
  const columns = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_: any, __: any, index: number) =>
        (pagination.current - 1) * pagination.pageSize + index + 1
    },
    { title: '用户名', dataIndex: 'userName', key: 'userName' },
    { title: '昵称', dataIndex: 'nickName', key: 'nickName' },
    { title: '登录IP', dataIndex: 'ipaddr', key: 'ipaddr' },
    { title: '浏览器', dataIndex: 'browser', key: 'browser' },
    { title: '操作系统', dataIndex: 'os', key: 'os' },
    { title: '登录时间', dataIndex: 'loginTime', key: 'loginTime' },
    { title: '过期时间', dataIndex: 'expireTime', key: 'expireTime' },
    { title: 'Token Key', dataIndex: 'tokenKey', key: 'tokenKey', ellipsis: true, width: 200 },
    {
      title: '操作',
      key: 'action',
      fixed: 'right' as const,
      width: 120,
      render: (_: any, record: OnlineUser) => (
        <Space size="small">
          {canForceLogout && (
            <Button type="link" size="small" danger icon={<LogoutOutlined />}
              onClick={() => handleForceLogout(record.tokenKey)}>
              强制下线
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const redisKeyColumns = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_: any, __: any, index: number) =>
        (redisPagination.current - 1) * redisPagination.pageSize + index + 1
    },
    { title: 'Redis Key', dataIndex: 'key', key: 'key', ellipsis: true },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_: any, record: RedisKeyVO) => (
        <>
          {canRedisDelete && (
            <Button type="link" size="small" danger onClick={() => deleteRedisKey(record.key)}>
              删除
            </Button>
          )}
        </>
      )
    }
  ];

  return (
    <Card 
      bordered={false} 
      style={{ 
        height: 'calc(100vh - 120px)', 
        display: 'flex', 
        flexDirection: 'column',
        gap: '16px'
      }}
    >
      {/* 上半部分：在线用户 */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <Input
          placeholder="搜索用户名/IP"
          allowClear
          value={searchParams.keyword}
          onChange={(e) => setSearchParams({ keyword: e.target.value })}
          onPressEnter={handleSearch}
          style={{ width: 240 }}
        />
        <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
          搜索
        </Button>
        <Button icon={<ReloadOutlined />} onClick={handleReset}>
          重置
        </Button>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        <Table<OnlineUser>
          rowKey="tokenKey"
          loading={loading}
          columns={columns}
          dataSource={onlineUsers}
          pagination={{
            ...pagination,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: (page, pageSize) => loadOnlineUsers(page, pageSize)
          }}
          scroll={{ x: 1300 }}
        />
      </div>

      {/* 下半部分：Redis 面板（有权限才显示） */}
      {canRedisList && (
        <Card
          title={<><DatabaseOutlined /> Redis 快捷操作面板</>}
          size="small"
          style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
        >
          <Row gutter={16} style={{ marginBottom: 16 }}>
            <Col span={6}>
              <Statistic
                title="Redis 连接状态"
                value={redisInfo.connectStatus}
                valueStyle={{ color: redisInfo.connectStatus === '连接正常' ? '#3f8600' : '#cf1322' }}
              />
            </Col>
            <Col span={6}>
              <Statistic title="当前在线用户数" value={redisInfo.onlineUserCount} />
            </Col>
            <Col span={6}>
              <Statistic title="内存占用" value={redisInfo.usedMemory} />
            </Col>
            <Col span={6}>
              <Statistic title="Redis Key 总数" value={redisInfo.totalKey} />
            </Col>
          </Row>

          <Space style={{ marginBottom: 16 }}>
            <Input
              placeholder="搜索 Redis Key"
              value={redisSearch}
              onChange={(e) => setRedisSearch(e.target.value)}
              style={{ width: 300 }}
              onPressEnter={handleRedisSearch}
            />
            <Button
              type="primary"
              icon={<SearchOutlined />}
              onClick={handleRedisSearch}
              loading={redisLoading}
            >
              搜索
            </Button>
            <Button icon={<ReloadOutlined />} onClick={() => {
              setRedisSearch('');
              setTimeout(() => loadRedisPage(1, redisPagination.pageSize), 0);
            }}>
              重置
            </Button>
          </Space>

          <div style={{ flex: 1, overflow: 'auto' }}>
            <Table<RedisKeyVO>
              rowKey="key"
              size="small"
              loading={redisLoading}
              columns={redisKeyColumns}
              dataSource={redisKeyList}
              pagination={{
                ...redisPagination,
                showSizeChanger: true,
                showTotal: (total) => `共 ${total} 条`,
                onChange: (page, pageSize) => loadRedisPage(page, pageSize)
              }}
              scroll={{ x: 800 }}
            />
          </div>
        </Card>
      )}
    </Card>
  );
};

export default OnlineUserPage;