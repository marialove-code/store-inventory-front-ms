import React, { useState, useEffect, useRef } from 'react';
import {
  Table, Button, Input, message, Modal, Switch, Space, Card, Typography
} from 'antd';
import {
  SearchOutlined, ReloadOutlined, DeleteOutlined
} from '@ant-design/icons';
import request from '../../utils/request';

const { Text } = Typography;

interface User {
  id: number;
  userName: string;
  nickName: string;
  sex: number;
  age: number;
  avatar: string;
  phone: string;
  email: string;
  status: number;
  remark: string;
  createTime: string;
  updateTime: string;
  password?: string;
  deleted?: number;
}

const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [searchParams, setSearchParams] = useState({
    nickName: '',
  });

  // 🔒 防重复请求锁（核心：只请求 1 次）
  const dataFetchedRef = useRef(false);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const { data } = await request.get('/sysUser/list', { params: searchParams });
      setUsers(data || []);
    } catch (err) {
      message.error('加载用户列表失败');
    } finally {
      setLoading(false);
    }
  };

  // ✅ 修复：开发环境也只调用 1 次
  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadUsers();
  }, []);

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该用户吗？此操作不可恢复。',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete(`/sysUser/user/${id}`);
          message.success('删除成功');
          loadUsers();
        } catch (err) {
          message.error('删除失败');
        }
      },
    });
  };

  const handleBatchDelete = () => {
    Modal.confirm({
      title: '批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个用户吗？`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.post('/sysUser/batchDelete', { ids: selectedRowKeys });
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadUsers();
        } catch (err) {
          message.error('批量删除失败');
        }
      },
    });
  };

  const handleResetPwd = (id: number) => {
    Modal.confirm({
      title: '重置密码',
      content: '确定将密码重置为 123456 吗？',
      onOk: async () => {
        try {
          await request.post(`/sysUser/resetPassword/${id}`);
          message.success('密码重置成功');
        } catch (err) {
          message.error('重置失败');
        }
      },
    });
  };

  const handleStatusChange = async (id: number, status: number) => {
    try {
      await request.post(`/sysUser/changeStatus/${id}`, { status });
      message.success('状态更新成功');
      loadUsers();
    } catch (err) {
      message.error('状态修改失败');
    }
  };

  const columns = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_: any, __: any, index: number) => index + 1
    },
    { title: '用户名', dataIndex: 'userName', key: 'userName' },
    { title: '昵称', dataIndex: 'nickName', key: 'nickName' },
    { title: '年龄', dataIndex: 'age', key: 'age', width: 80 },
    {
      title: '性别',
      dataIndex: 'sex',
      key: 'sex',
      width: 80,
      render: (s: number) => ['未知', '男', '女'][s] || '未知',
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
          onClick={(checked, e) => e.stopPropagation()}
          onChange={(val) => handleStatusChange(record.id, val ? 1 : 0)}
          checkedChildren="正常"
          unCheckedChildren="禁用"
        />
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 160,
      render: (_: any, record: User) => (
        <Space size="small" onClick={(e) => e.stopPropagation()}>
          <Button type="link" size="small" onClick={() => handleResetPwd(record.id)}>重置密码</Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record.id)}>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <Card bordered={false}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
        <Input
          placeholder="输入昵称查询"
          allowClear
          value={searchParams.nickName}
          onChange={(e) => setSearchParams({ nickName: e.target.value })}
          onPressEnter={loadUsers}
          style={{ width: 240 }}
        />

        <Button type="primary" icon={<SearchOutlined />} onClick={loadUsers}>搜索</Button>
        <Button 
          icon={<ReloadOutlined />} 
          onClick={() => {
            setSearchParams({ nickName: '' });
            setSelectedRowKeys([]);
            loadUsers();
          }}
        >
          重置
        </Button>

        <Button
          type={selectedRowKeys.length >= 2 ? "primary" : "default"}
          danger={false}
          icon={<DeleteOutlined />}
          disabled={selectedRowKeys.length < 2}
          onClick={handleBatchDelete}
          style={selectedRowKeys.length >= 2 ? { backgroundColor: '#ff7875', borderColor: '#ff7875' } : {}}
        >
          批量删除
        </Button>
        
        {selectedRowKeys.length > 0 && (
          <Text type="secondary" style={{ marginLeft: 8 }}>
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
          pageSize: 10,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
        }}
        scroll={{ x: 1100 }}
        rowSelection={{
          type: 'checkbox',
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
        onRow={(record) => ({
          onClick: () => {
            const key = record.id;
            const newKeys = [...selectedRowKeys];
            const index = newKeys.indexOf(key);
            if (index >= 0) {
              newKeys.splice(index, 1);
            } else {
              newKeys.push(key);
            }
            setSelectedRowKeys(newKeys);
          },
        })}
      />
    </Card>
  );
};

export default UserManagementPage;