import React, { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Input,
  message,
  Modal,
  Switch,
  Space,
  Card,
  Typography,
  Form,
  Tree,
  Spin
} from 'antd';

import type { ColumnsType } from 'antd/es/table';
import type { DataNode } from 'antd/es/tree';

import {
  SearchOutlined,
  ReloadOutlined,
  DeleteOutlined,
  PlusOutlined,
  EditOutlined,
  SafetyOutlined
} from '@ant-design/icons';

import request from '../../utils/request';

// 权限 Hook
import { usePermission } from '@/hooks/usePermission';
// 无权限页面
import NoPermissionPage from '@/pages/NoPermissionPage';

import { PERMISSIONS } from '@/constants/permissions'; // 👈 引入权限常量

// 👇 只加这一句，获取你已经登录的用户
// 👇 改成用你现有的 authStore
import useAuthStore from '@/store/useAuthStore';


const { Text } = Typography;

/**
 * 角色实体
 */
interface Role {
  id: string;
  roleName: string;
  roleCode: string;
  remark: string;
  status: number;
  createTime: string;
}

/**
 * 权限树节点
 */
interface PermissionTreeNode extends DataNode {
  title: string;
  key: React.Key;
  children?: PermissionTreeNode[];
}

const RoleManagementPage: React.FC = () => {
  // ======================
  // 🔥 严格按你的要求：必须有 list 才能进页面
  // ======================
  const canList = usePermission(PERMISSIONS.ROLE.LIST);

  // 🔥 权限格式统一修改
  const canAdd = usePermission(PERMISSIONS.ROLE.ADD);
  const canEdit = usePermission(PERMISSIONS.ROLE.EDIT);
  const canDelete = usePermission(PERMISSIONS.ROLE.DELETE);
  const canBatchDelete = usePermission(PERMISSIONS.ROLE.BATCH_DELETE);
  const canChangeStatus = usePermission(PERMISSIONS.ROLE.STATUS);
  const canAssignPerm = usePermission(PERMISSIONS.ROLE.ASSIGN);

  // 👇 只加这一句，获取当前登录用户（你登录时已经存好了）
  // 👇 加这行日志，看用户信息有没有拿到
  const { currentUser } = useAuthStore();
  console.log('【角色页日志】当前登录用户信息：', currentUser);
  console.log('【角色页日志】用户角色：', currentUser?.roles);
  console.log('【角色页日志】是否包含 SUPER_ADMIN：', currentUser?.roles?.includes('SUPER_ADMIN'));

  // ======================
  // 🔥 没有 list 直接显示无权限页面
  // ======================
  if (!canList) {
    return <NoPermissionPage />;
  }

  /**
   * 基础状态
   */
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);

  // 单个状态切换 loading
  const [statusLoadingId, setStatusLoadingId] = useState('');

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const [searchParams, setSearchParams] = useState({
    keyword: ''
  });

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  const [submitPermIds, setSubmitPermIds] = useState<React.Key[]>([]);

  /**
   * 新增/编辑角色
   */
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [form] = Form.useForm();

  /**
   * 分配权限
   */
  const [permModalVisible, setPermModalVisible] = useState(false);
  const [currentRoleId, setCurrentRoleId] = useState('');
  const [permissionTree, setPermissionTree] = useState<PermissionTreeNode[]>([]);
  const [checkedPermIds, setCheckedPermIds] = useState<React.Key[]>([]);
  const [permLoading, setPermLoading] = useState(false);
  // 控制展开状态
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);

  // 递归获取所有节点 key
  const getAllNodeKeys = (nodes: PermissionTreeNode[]): React.Key[] => {
    let keys: React.Key[] = [];
    nodes.forEach(node => {
      keys.push(node.key);
      if (node.children && node.children.length > 0) {
        keys = keys.concat(getAllNodeKeys(node.children));
      }
    });
    return keys;
  };

  // 获取前两级 key
  const getFirstTwoLevelKeys = (nodes: PermissionTreeNode[]): React.Key[] => {
    let keys: React.Key[] = [];
    nodes.forEach(node => {
      keys.push(node.key); // 第一层
      if (node.children && node.children.length > 0) {
        node.children.forEach(child => {
          keys.push(child.key); // 第二层
        });
      }
    });
    return keys;
  };
  

  /**
   * 加载角色列表
   */
  const loadRoles = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res = await request.get('/sysRole/list', {
        params: {
          keyword: searchParams.keyword,
          pageNum,
          pageSize
        }
      }) as any;

      if (res?.code === 200) {
        const pageData = res.data;
        setRoles(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0
        });
      } else {
        message.error(res?.message || '获取角色列表失败');
      }
    } catch (err: any) {
      console.error(err);
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('加载角色列表失败');
      }
    } finally {
      setLoading(false);
    }
  };

  /**
   * 页面初始化
   */
  useEffect(() => {
    loadRoles();
  }, []);

  /**
   * 搜索
   */
  const handleSearch = () => {
    loadRoles(1, pagination.pageSize);
  };

  /**
   * 重置
   */
  const handleReset = () => {
    setSearchParams({ keyword: '' });
    setSelectedRowKeys([]);
    loadRoles(1, pagination.pageSize);
  };

  /**
   * 打开新增
   */
  const handleAdd = () => {
    setEditingRole(null);
    form.resetFields();
    form.setFieldsValue({ status: true });
    setModalVisible(true);
  };

  /**
   * 打开编辑
   */
  const handleEdit = (record: Role) => {
    setEditingRole(record);
    form.setFieldsValue({
      roleName: record.roleName,
      roleCode: record.roleCode,
      remark: record.remark,
      status: record.status === 1
    });
    setModalVisible(true);
  };

  /**
   * 保存角色
   */
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const submitData = {
        ...values,
        status: values.status ? 1 : 0
      };

      if (editingRole) {
        await request.put(`/sysRole/${editingRole.id}`, submitData);
        message.success('编辑成功');
      } else {
        await request.post('/sysRole', submitData);
        message.success('新增成功');
      }

      setModalVisible(false);
      loadRoles(pagination.current, pagination.pageSize);
    } catch (err) {
      message.error(editingRole ? '编辑失败' : '新增失败');
    }
  };

  /**
   * 删除角色
   */
  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除该角色吗？',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete(`/sysRole/${id}`);
          message.success('删除成功');
          loadRoles(pagination.current, pagination.pageSize);
        } catch (err: any) {
          if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
            message.error('无权限访问');
          } else {
            message.error('删除失败');
          }
        }
      }
    });
  };

  /**
   * 批量删除
   */
  const handleBatchDelete = () => {
    Modal.confirm({
      title: '批量删除',
      content: `确认删除选中的 ${selectedRowKeys.length} 个角色吗？`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete('/sysRole/batch', { data: selectedRowKeys });
          message.success('批量删除成功');
          setSelectedRowKeys([]);
          loadRoles(1, pagination.pageSize);
        } catch (err: any) {
          if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
            message.error('无权限访问');
          } else {
            message.error('批量删除失败');
          }
        }
      }
    });
  };

  /**
   * 修改角色状态
   */
  const handleStatusChange = async (id: string, status: number) => {
    try {
      setStatusLoadingId(id);
      await request.put(`/sysRole/${id}/status`, null, { params: { status } });
      message.success('状态更新成功');
      setRoles(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    } catch (err: any) {
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('状态修改失败');
      }
    } finally {
      setStatusLoadingId('');
    }
  };

  /**
   * 打开权限弹窗
   */
  const handleOpenPermModal = async (roleId: string) => {
    setCurrentRoleId(roleId);
    setPermModalVisible(true);
    setPermLoading(true);
    setCheckedPermIds([]);
    setExpandedKeys([]);

    try {
      let treeData: PermissionTreeNode[] = [];
      const treeRes = await request.get('/sysRole/permission/tree') as any;

      if (treeRes.code === 200) {
        const convertTree = (nodes: any[]): PermissionTreeNode[] => {
          return nodes.map(node => ({
            key: node.id,
            title: node.permName,
            children: node.children && node.children.length > 0 ? convertTree(node.children) : []
          }));
        };

        treeData = convertTree(treeRes.data);
        setPermissionTree(treeData);
        setExpandedKeys(getFirstTwoLevelKeys(treeData));
      }

      const idsRes = await request.get(`/sysRole/${roleId}/permissionIds`) as any;

      if (idsRes.code === 200) {
        const checkedKeys = filterCheckedKeys(treeData, idsRes.data);
        setCheckedPermIds(checkedKeys);
        setSubmitPermIds(idsRes.data);
      }

    } catch (err) {
      message.error('加载权限数据失败');
    } finally {
      setPermLoading(false);
    }
  };

  /**
   * 关闭权限弹窗
   */
  const handleClosePermModal = () => {
    setPermModalVisible(false);
    setCurrentRoleId('');
    setCheckedPermIds([]);
    setSubmitPermIds([]);
    setPermissionTree([]);
    setExpandedKeys([]);
  };

  const filterCheckedKeys = (tree: PermissionTreeNode[], ids: React.Key[]): React.Key[] => {
    const result: React.Key[] = [];
    const loop = (nodes: PermissionTreeNode[]) => {
      nodes.forEach(node => {
        if (!node.children || node.children.length === 0) {
          if (ids.includes(node.key)) {
            result.push(node.key);
          }
          return;
        }
        const childKeys = getAllNodeKeys(node.children);
        const allChecked = childKeys.every(key => ids.includes(key));
        if (allChecked && ids.includes(node.key)) {
          result.push(node.key);
        }
        loop(node.children);
      });
    };
    loop(tree);
    return [...new Set(result)];
  };

  /**
   * 保存权限
   */
  const handleSavePerm = async () => {
    try {
      const uniquePermIds = [...new Set(submitPermIds)];
      await request.post(`/sysRole/${currentRoleId}/permission`, uniquePermIds);
      message.success('权限分配成功');
      handleClosePermModal();
    } catch (err) {
      message.error('权限分配失败');
    }
  };

  /**
   * 表格列配置
   */
  const columns: ColumnsType<Role> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1
    },
    { title: '角色名称', dataIndex: 'roleName', key: 'roleName' },
    { title: '角色编码', dataIndex: 'roleCode', key: 'roleCode' },
    { title: '备注', dataIndex: 'remark', key: 'remark' },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (st, record) => {
        // ==============================================
        // 🔥 你要的最终规则：只有非超管登录才禁用 SUPER_ADMIN
        const isLoginSuperAdmin = currentUser?.roles?.includes('SUPER_ADMIN') ?? false;
        const isRowSuperAdmin = record.roleCode === 'SUPER_ADMIN';
        const disabled = !isLoginSuperAdmin && isRowSuperAdmin;
        // ==============================================
         // 👇 加日志，看每一行的判断结果
  console.log(`【角色页日志】行ID=${record.id}，角色编码=${record.roleCode}，isLoginSuperAdmin=${isLoginSuperAdmin}，disabled=${disabled}`);

        return canChangeStatus ? (
          <Switch
            checked={st === 1}
            loading={statusLoadingId === record.id}
            checkedChildren="正常"
            unCheckedChildren="禁用"
            onChange={(val) => handleStatusChange(record.id, val ? 1 : 0)}
            disabled={disabled}
          />
        ) : (
          <span>{st === 1 ? '正常' : '禁用'}</span>
        );
      }
    },
    {
      title: '操作',
      key: 'action',
      width: 320,
      fixed: 'right',
      render: (_, record) => {
        // ==============================================
        // 🔥 你要的最终规则：只有非超管登录才禁用 SUPER_ADMIN
        const isLoginSuperAdmin = currentUser?.roles?.includes('SUPER_ADMIN');
        const isRowSuperAdmin = record.roleCode === 'SUPER_ADMIN';
        const disabled = !isLoginSuperAdmin && isRowSuperAdmin;
        // ==============================================
        // 👇 加日志
  console.log(`【角色页日志】操作列 - 行ID=${record.id}，disabled=${disabled}`);

        return (
          <Space size="small">
            {canEdit && (
              <Button
                type="link"
                size="small"
                icon={<EditOutlined />}
                onClick={() => handleEdit(record)}
                disabled={disabled}
              >
                编辑
              </Button>
            )}
            {canAssignPerm && (
              <Button
                type="link"
                size="small"
                icon={<SafetyOutlined />}
                onClick={() => handleOpenPermModal(record.id)}
                disabled={disabled}
              >
                分配权限
              </Button>
            )}
            {canDelete && (
              <Button
                type="link"
                size="small"
                danger
                onClick={() => handleDelete(record.id)}
                disabled={disabled}
              >
                删除
              </Button>
            )}
          </Space>
        );
      }
    }
  ];

  return (
    <Card bordered={false} style={{ minHeight: '100%' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <Input
          placeholder="输入角色名称/编码查询"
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

        {canAdd && (
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新增角色
          </Button>
        )}

        {canBatchDelete && (
          <Button
            type="primary"
            danger
            icon={<DeleteOutlined />}
            disabled={
              selectedRowKeys.length === 0 ||
              roles.some(r => {
                const isLoginSuperAdmin = currentUser?.roles?.includes('SUPER_ADMIN');
                return selectedRowKeys.includes(r.id) && !isLoginSuperAdmin && r.roleCode === 'SUPER_ADMIN';
              })
            }
            onClick={handleBatchDelete}
          >
            批量删除
          </Button>
        )}

        {selectedRowKeys.length > 0 && (
          <Text type="secondary">已选 {selectedRowKeys.length} 项</Text>
        )}
      </div>

      <Table<Role>
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={roles}
        scroll={{ x: 1000 }}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys)
        }}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
          onChange: (page, pageSize) => loadRoles(page, pageSize)
        }}
      />

      <Modal
        title={editingRole ? '编辑角色' : '新增角色'}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
        maskClosable={false}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="roleName"
            label="角色名称"
            rules={[{ required: true, message: '请输入角色名称' }]}
          >
            <Input placeholder="请输入角色名称" />
          </Form.Item>
          <Form.Item
            name="roleCode"
            label="角色编码"
            rules={[{ required: true, message: '请输入角色编码' }]}
          >
            <Input placeholder="例如：admin" disabled={!!editingRole} />
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked">
            <Switch checkedChildren="正常" unCheckedChildren="禁用" />
          </Form.Item>
          <Form.Item name="remark" label="备注">
            <Input.TextArea rows={3} placeholder="请输入备注" />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="分配权限"
        open={permModalVisible}
        onOk={handleSavePerm}
        onCancel={handleClosePermModal}
        width={500}
        maskClosable={false}
      >
        <Spin spinning={permLoading}>
          <Tree
            checkable
            expandedKeys={expandedKeys}
            onExpand={(keys) => setExpandedKeys(keys)}
            treeData={permissionTree}
            checkedKeys={checkedPermIds}
            onCheck={(checkedKeys, info) => {
              const checked = Array.isArray(checkedKeys) ? checkedKeys : checkedKeys.checked;
              const halfChecked = (info.halfCheckedKeys || []) as React.Key[];
              setCheckedPermIds(checked);
              setSubmitPermIds([...new Set([...checked, ...halfChecked])]);
            }}
          />
        </Spin>
      </Modal>
    </Card>
  );
};

export default RoleManagementPage;