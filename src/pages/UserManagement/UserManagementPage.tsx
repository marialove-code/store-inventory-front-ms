import React, { useState, useEffect, useRef } from 'react';
import {
  Table, Button, Input, message, Modal, Switch, Space, Card, Typography
} from 'antd';
import {
  SearchOutlined, ReloadOutlined, DeleteOutlined
} from '@ant-design/icons';
import request from '../../utils/request';

const { Text } = Typography;

// 根据你截图中的 API 返回值定义的接口
interface User {
  id: string;
  userName: string;
  nickName: string;
  sex: number;
  age?: number; // 截图中部分数据未显示年龄，设为可选
  phone: string;
  status: number;
  createTime: string;
}

const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  const dataFetchedRef = useRef(false);

  /**
   * 加载用户列表
   */
  const loadUsers = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res: any = await request.get('/sysUser/list', {
        params: {
          keyword: searchParams.keyword,
          pageNum,
          pageSize
        }
      });

      // --- 关键逻辑：兼容性处理 ---
      // 如果你的 request.ts 拦截器返回的是 res.data，则直接用 res
      // 如果返回的是原生 axios response，则用 res.data
      const responseData = res.code !== undefined ? res : res.data;

      if (responseData && responseData.code === 0) {
        const pageData = responseData.data;
        setUsers(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0
        });
      } else {
        message.error(responseData?.message || '获取数据失败');
      }
    } catch (err: any) {
      console.error('Fetch Error:', err);
      // 👇 这里是新增：权限异常时提示
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('加载用户列表失败，请检查网络或登录状态');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadUsers();
  }, []);

  // 搜索
  const handleSearch = () => {
    loadUsers(1, pagination.pageSize);
  };

  // 重置
  const handleReset = () => {
    setSearchParams({ keyword: '' });
    setSelectedRowKeys([]);
    // 注意：这里需要传入最新的参数，或者在下一次渲染执行
    loadUsers(1, 10);
  };

  // ====================== 【只改这里】单个删除 ======================
  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该用户吗？此操作不可恢复。',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete(`/sysUser/${id}`);
          message.success('删除成功');
          loadUsers(pagination.current, pagination.pageSize);
        } catch (err: any) {
          // 👇 这里是新增：权限异常时提示
          if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
            message.error('无权限访问');
          } else {
            message.error('删除失败');
          }
        }
      },
    });
  };

  // ====================== 【只改这里】批量删除 ======================
  const handleBatchDelete = () => {
    Modal.confirm({
      title: '批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个用户吗？`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete('/sysUser/batch', {
            data: selectedRowKeys
          });
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadUsers(1, pagination.pageSize);
        } catch (err: any) {
          // 👇 这里是新增：权限异常时提示
          if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
            message.error('无权限访问');
          } else {
            message.error('批量删除失败');
          }
        }
      },
    });
  };

  // ====================== 【只改这里】重置密码 ======================
  const handleResetPwd = (id: string) => {
    Modal.confirm({
      title: '重置密码',
      content: '确定将密码重置为 123456 吗？',
      onOk: async () => {
        try {
          await request.put(`/sysUser/${id}/resetPassword`);
          message.success('密码重置成功');
        } catch (err: any) {
          // 👇 这里是新增：权限异常时提示
          if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
            message.error('无权限访问');
          } else {
            message.error('重置失败');
          }
        }
      },
    });
  };

  // ====================== 【只改这里】状态修改 ======================
  const handleStatusChange = async (id: string, status: number) => {
    try {
      await request.put(`/sysUser/${id}/status`, null, {
        params: { status }
      });
      message.success('状态更新成功');
      setUsers(prev => prev.map(u => u.id === id ? { ...u, status } : u));
    } catch (err: any) {
      // 👇 这里是新增：权限异常时提示
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('状态修改失败');
      }
    }
  };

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
    { title: '年龄', dataIndex: 'age', key: 'age', width: 80 },
    {
      title: '性别',
      dataIndex: 'sex',
      key: 'sex',
      width: 80,
      render: (s: number) => {
        const sexMap: Record<number, string> = { 0: '女', 1: '男', 2: '未知' };
        return sexMap[s] || '未知';
      },
    },
    { title: '手机号', dataIndex: 'phone', key: 'phone' },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (st: number, record: User) => (
        <Switch
          checked={st === 1}
          loading={loading}
          onChange={(val) => handleStatusChange(record.id, val ? 1 : 0)}
          checkedChildren="正常"
          unCheckedChildren="禁用"
        />
      ),
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right' as const,
      width: 160,
      render: (_: any, record: User) => (
        <Space size="small">
          <Button type="link" size="small" onClick={() => handleResetPwd(record.id)}>重置密码</Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record.id)}>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <Card bordered={false} style={{ minHeight: '100%' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <Input
          placeholder="输入关键词查询"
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

        <Button
          type="primary"
          danger
          icon={<DeleteOutlined />}
          disabled={selectedRowKeys.length === 0}
          onClick={handleBatchDelete}
        >
          批量删除
        </Button>
        
        {selectedRowKeys.length > 0 && (
          <Text type="secondary">
            已选 {selectedRowKeys.length} 项
          </Text>
        )}
      </div>

      <Table<User>
        rowKey="id" 
        loading={loading}
        columns={columns}
        dataSource={users}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
          onChange: (page, pageSize) => loadUsers(page, pageSize)
        }}
        scroll={{ x: 1000 }}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
      />
    </Card>
  );
};

export default UserManagementPage;