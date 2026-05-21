import React, { useState, useEffect, useRef } from 'react';
import {
  Table, Button, Input, message, Modal, Switch, Space, Card, Typography, Checkbox, Spin
} from 'antd';
import {
  SearchOutlined, ReloadOutlined, DeleteOutlined, UserOutlined, PlusOutlined, EditOutlined
} from '@ant-design/icons';
import request from '../../utils/request';

import { useLoginUser } from '@/context/LoginUserContext';
import { usePermission } from '@/hooks/usePermission';

const { Text } = Typography;

interface User {
  id: string;
  userName: string;
  nickName: string;
  sex: number;
  age?: number;
  phone: string;
  status: number;
  createTime: string;
}

interface Role {
  id: string;
  roleName: string;
  roleCode: string;
  status: number;
}

const UserManagementPage: React.FC = () => {
  const loginUser = useLoginUser();

  // 直接写死权限标识，和后端返回完全对齐
  const canAdd = usePermission('system:user:add') || usePermission('system:user:manage');
  const canEdit = usePermission('system:user:edit') || usePermission('system:user:manage');
  const canDelete = usePermission('system:user:delete') || usePermission('system:user:manage');
  const canBatchDelete = usePermission('system:user:batchDelete') || usePermission('system:user:manage');
  const canAssign = usePermission('system:user:assign') || usePermission('system:user:manage');
  const canResetPwd = usePermission('system:user:resetPwd') || usePermission('system:user:manage');
  const canChangeStatus = usePermission('system:user:changeStatus') || usePermission('system:user:manage');

  // 调试用：查看权限判断结果
  console.log('用户页权限判断:', { canAdd, canEdit, canDelete, canBatchDelete, canAssign, canResetPwd, canChangeStatus });

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  const [roleModalVisible, setRoleModalVisible] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [allRoles, setAllRoles] = useState<Role[]>([]);
  const [checkedRoleIds, setCheckedRoleIds] = useState<React.Key[]>([]);
  const [roleLoading, setRoleLoading] = useState(false);

  const dataFetchedRef = useRef(false);

  if (!loginUser || !loginUser.permissions || loginUser.permissions.length === 0) {
    return (
      <Card bordered={false} style={{ minHeight: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Spin tip="正在配置安全沙箱权限..." size="large" />
      </Card>
    );
  }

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

      if (res?.code === 200) {
        const pageData = res.data;
        setUsers(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0
        });
      } else {
        message.error(res?.message || '获取数据失败');
      }
    } catch (err: any) {
      console.error('Fetch Error:', err);
      message.error('加载用户列表失败，请检查网络或登录状态');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadUsers();
  }, []);

  const handleSearch = () => {
    loadUsers(1, pagination.pageSize);
  };

  const handleReset = () => {
    setSearchParams({ keyword: '' });
    setSelectedRowKeys([]);
    loadUsers(1, pagination.pageSize);
  };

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
          await request.delete('/sysUser/batch', {
            data: selectedRowKeys
          });
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadUsers(1, pagination.pageSize);
        } catch (err: any) {
          message.error('批量删除失败');
        }
      },
    });
  };

  const handleResetPwd = (id: string) => {
    Modal.confirm({
      title: '重置密码',
      content: '确定将密码重置为 123456 吗？',
      onOk: async () => {
        try {
          await request.put(`/sysUser/${id}/resetPassword`);
          message.success('密码重置成功');
        } catch (err: any) {
          message.error('重置失败');
        }
      },
    });
  };

  const handleStatusChange = async (id: string, status: number) => {
    try {
      await request.put(`/sysUser/${id}/status`, null, {
        params: { status }
      });
      message.success('状态更新成功');
      setUsers(prev => prev.map(u => u.id === id ? { ...u, status } : u));
    } catch (err: any) {
      message.error('状态修改失败');
    }
  };

  const handleOpenRoleModal = async (userId: string) => {
    setCurrentUserId(userId);
    setRoleModalVisible(true);
    setRoleLoading(true);
    setCheckedRoleIds([]);

    try {
      const rolesRes = await request.get('/sysRole/listAll') as any;
      if (rolesRes.code === 200) {
        setAllRoles(rolesRes.data.filter((role: Role) => role.status === 1));
      }

      const idsRes = await request.get(`/sysUser/${userId}/roleIds`) as any;
      if (idsRes.code === 200) {
        setCheckedRoleIds(idsRes.data);
      }
    } catch (err) {
      message.error('加载角色数据失败，请稍后重试');
    } finally {
      setRoleLoading(false);
    }
  };

  const handleSaveUserRole = async () => {
    try {
      await request.post(`/sysUser/${currentUserId}/role`, checkedRoleIds) as any;
      message.success('角色分配成功');
      setRoleModalVisible(false);
    } catch (err) {
      message.error('角色分配失败，请稍后重试');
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
      width: 120,
      render: (st: number, record: User) => canChangeStatus ? (
        <Switch
          checked={st === 1}
          onChange={(val) => handleStatusChange(record.id, val ? 1 : 0)}
          checkedChildren="正常"
          unCheckedChildren="禁用"
        />
      ) : (
        <span>{st === 1 ? '正常' : '禁用'}</span>
      ),
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right' as const,
      width: 320,
      render: (_: any, record: User) => (
        <Space size="small">
          {canResetPwd && (
            <Button type="link" size="small" onClick={() => handleResetPwd(record.id)}>重置密码</Button>
          )}
          {canAssign && (
            <Button 
              type="link" 
              size="small" 
              icon={<UserOutlined />} 
              onClick={() => handleOpenRoleModal(record.id)}
            >
              分配角色
            </Button>
          )}
          {canDelete && (
            <Button type="link" size="small" danger onClick={() => handleDelete(record.id)}>删除</Button>
          )}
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

        {canBatchDelete && (
          <Button
            type="primary"
            danger
            icon={<DeleteOutlined />}
            disabled={selectedRowKeys.length === 0}
            onClick={handleBatchDelete}
          >
            批量删除
          </Button>
        )}
        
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

      <Modal
        title="分配角色"
        open={roleModalVisible}
        onOk={handleSaveUserRole}
        onCancel={() => setRoleModalVisible(false)}
        maskClosable={false}
        width={400}
      >
        <Spin spinning={roleLoading}>
          <Checkbox.Group
            value={checkedRoleIds}
            onChange={(values) => setCheckedRoleIds(values)}
            style={{ width: '100%' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {allRoles.map(role => (
                <Checkbox key={role.id} value={role.id}>
                  {role.roleName}
                </Checkbox>
              ))}
            </div>
          </Checkbox.Group>
        </Spin>
      </Modal>
    </Card>
  );
};

export default UserManagementPage;