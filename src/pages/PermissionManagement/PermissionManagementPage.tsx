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
  Form,
  TreeSelect,
  Select,
  Spin
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { DataNode } from 'antd/es/tree';
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  EditOutlined
} from '@ant-design/icons';

import request from '../../utils/request';
// 全局安全上下文、权限判定 Hook 以及你的配置常量
import { useLoginUser } from '@/context/LoginUserContext';
import { usePermission } from '@/hooks/usePermission';
import { PERMISSIONS } from '@/constants/permissions';

const { Option } = Select;

/**
 * 权限实体
 */
interface Permission {
  id: string;
  parentId: string;
  permName: string;
  permType: string;
  path?: string;
  component?: string;
  permCode?: string;
  icon?: string;
  sort: number;
  status: number;
  createTime: string;
}

/**
 * 权限树节点（用于上级选择）
 */
interface PermissionTreeNode extends DataNode {
  title: string;
  key: React.Key;
  children?: PermissionTreeNode[];
}

const PermissionManagementPage: React.FC = () => {
  const loginUser = useLoginUser();

  // 使用可选链 ?. 防御降级，确保就算常量文件缓存没更新也绝不挂掉白屏
  const canAdd = usePermission(PERMISSIONS?.PERMISSION?.ADD || 'system:permission:add');
  const canEdit = usePermission(PERMISSIONS?.PERMISSION?.EDIT || 'system:permission:edit');
  const canDelete = usePermission(PERMISSIONS?.PERMISSION?.DELETE || 'system:permission:delete');
  const canChangeStatus = usePermission(PERMISSIONS?.PERMISSION?.STATUS || 'system:permission:changeStatus');

  /**
   * 基础状态
   */
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusLoadingId, setStatusLoadingId] = useState('');

  // 🛠️ 删除了 selectedRowKeys 状态，不再记录选中的行
  const [searchParams, setSearchParams] = useState({
    keyword: '',
    permType: undefined as string | undefined,
    status: undefined as number | undefined
  });
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  /**
   * 新增/编辑权限
   */
  const [modalVisible, setModalVisible] = useState(false);
  const [editingPerm, setEditingPerm] = useState<Permission | null>(null);
  const [form] = Form.useForm();

  // 上级权限树数据
  const [permTreeData, setPermTreeData] = useState<PermissionTreeNode[]>([]);
  const [treeLoading, setTreeLoading] = useState(false);

  // ====================== ⚡ 异步数据防闪烁安全沙箱 ======================
  if (!loginUser || !loginUser.permissions || loginUser.permissions.length === 0) {
    return (
      <Card bordered={false} style={{ minHeight: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Spin tip="正在配置安全沙箱权限..." size="large" />
      </Card>
    );
  }

  /**
   * 加载权限列表
   */
  const loadPermissions = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res = await request.get('/sysPermission/list', {
        params: {
          keyword: searchParams.keyword,
          permType: searchParams.permType,
          status: searchParams.status,
          pageNum,
          pageSize
        }
      }) as any;
      if (res?.code === 200) {
        const pageData = res.data;
        setPermissions(pageData.records || []);
        setPagination({
          current: Number(pageData.current) || pageNum,
          pageSize: Number(pageData.size) || pageSize,
          total: Number(pageData.total) || 0
        });
      } else {
        message.error(res?.message || '获取权限列表失败');
      }
    } catch (err: any) {
      console.error(err);
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('加载权限列表失败');
      }
    } finally {
      setLoading(false);
    }
  };

  /**
   * 加载权限树
   */
  const loadPermTree = async () => {
    setTreeLoading(true);
    try {
      const res = await request.get('/sysPermission/tree') as any;
      if (res?.code === 200) {
        const convertTree = (nodes: any[]): PermissionTreeNode[] => {
          return nodes.map(node => ({
            key: node.id,
            title: node.permName,
            value: node.id, 
            children: node.children && node.children.length > 0 ? convertTree(node.children) : undefined
          }));
        };
        setPermTreeData(convertTree(res.data));
      }
    } catch (err) {
      message.error('加载上级权限树失败');
    } finally {
      setTreeLoading(false);
    }
  };

  useEffect(() => {
    loadPermissions();
    loadPermTree();
  }, []);

  const handleSearch = () => {
    loadPermissions(1, pagination.pageSize);
  };

  const handleReset = () => {
    setSearchParams({ keyword: '', permType: undefined, status: undefined });
    // 🛠️ 移除了重置多选 key 的操作
    loadPermissions(1, 10);
  };

  const handleAdd = () => {
    setEditingPerm(null);
    form.resetFields();
    form.setFieldsValue({ status: true, permType: 'C', sort: 0 });
    setModalVisible(true);
  };

  const handleEdit = (record: Permission) => {
    setEditingPerm(record);
    form.setFieldsValue({
      parentId: record.parentId,
      permName: record.permName,
      permType: record.permType,
      path: record.path,
      component: record.component,
      permCode: record.permCode,
      icon: record.icon,
      sort: record.sort,
      status: record.status === 1
    });
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const submitData = {
        ...values,
        status: values.status ? 1 : 0
      };

      if (editingPerm) {
        await request.put(`/sysPermission/${editingPerm.id}`, submitData);
        message.success('编辑成功');
      } else {
        await request.post('/sysPermission', submitData);
        message.success('新增成功');
      }

      setModalVisible(false);
      loadPermissions(pagination.current, pagination.pageSize);
      loadPermTree();
    } catch (err) {
      message.error(editingPerm ? '编辑失败' : '新增失败');
    }
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定删除该权限吗？删除后其子权限也将失效！',
      okText: '确定',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete(`/sysPermission/${id}`);
          message.success('删除成功');
          loadPermissions(pagination.current, pagination.pageSize);
          loadPermTree();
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

  const handleStatusChange = async (id: string, status: number) => {
    try {
      setStatusLoadingId(id);
      await request.put(`/sysPermission/${id}/status`, null, { params: { status } });
      message.success('状态更新成功');
      setPermissions(prev => prev.map(item => item.id === id ? { ...item, status } : item));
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

  const columns: ColumnsType<Permission> = [
    {
      title: '#',
      key: 'index',
      width: 60,
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1
    },
    {
      title: '权限名称',
      dataIndex: 'permName',
      key: 'permName'
    },
    {
      title: '类型',
      dataIndex: 'permType',
      key: 'permType',
      width: 80,
      render: (type) => {
        const map: Record<string, string> = { 'M': '目录', 'C': '菜单', 'F': '按钮' };
        return map[type] || type;
      }
    },
    {
      title: '路由地址',
      dataIndex: 'path',
      key: 'path'
    },
    {
      title: '组件路径',
      dataIndex: 'component',
      key: 'component'
    },
    {
      title: '权限标识',
      dataIndex: 'permCode',
      key: 'permCode'
    },
    {
      title: '排序',
      dataIndex: 'sort',
      key: 'sort',
      width: 60
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (st, record) => canChangeStatus ? (
        <Switch
          checked={st === 1}
          loading={statusLoadingId === record.id}
          checkedChildren="正常"
          unCheckedChildren="禁用"
          onChange={(val) => handleStatusChange(record.id, val ? 1 : 0)}
        />
      ) : (
        <span>{st === 1 ? '正常' : '禁用'}</span>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime'
    },
    {
      title: '操作',
      key: 'action',
      width: 160,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {canEdit && (
            <Button
              type="link"
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            >
              编辑
            </Button>
          )}
          {canDelete && (
            <Button
              type="link"
              size="small"
              danger
              onClick={() => handleDelete(record.id)}
            >
              删除
            </Button>
          )}
        </Space>
      )
    }
  ];

  return (
    <Card bordered={false} style={{ minHeight: '100%' }}>
      {/* 条件过滤过滤栏 */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <Input
          placeholder="输入权限名称查询"
          allowClear
          value={searchParams.keyword}
          onChange={(e) => setSearchParams({ ...searchParams, keyword: e.target.value })}
          onPressEnter={handleSearch}
          style={{ width: 200 }}
        />
        <Select
          placeholder="请选择类型"
          allowClear
          style={{ width: 120 }}
          value={searchParams.permType}
          onChange={(val) => setSearchParams({ ...searchParams, permType: val })}
        >
          <Option value="M">目录</Option>
          <Option value="C">菜单</Option>
          <Option value="F">按钮</Option>
        </Select>
        <Select
          placeholder="请选择状态"
          allowClear
          style={{ width: 120 }}
          value={searchParams.status}
          onChange={(val) => setSearchParams({ ...searchParams, status: val })}
        >
          <Option value={1}>正常</Option>
          <Option value={0}>禁用</Option>
        </Select>
        <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
          搜索
        </Button>
        <Button icon={<ReloadOutlined />} onClick={handleReset}>
          重置
        </Button>
        
        {canAdd && (
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新增权限
          </Button>
        )}
        {/* 🛠️ 移除了底部的已选 X 项提示 */}
      </div>

      {/* 表格数据 */}
      <Table<Permission>
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={permissions}
        scroll={{ x: 1200 }}
        // 🛠️ 彻底移除了 rowSelection 属性，这样就不会显示复选框列了
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
          onChange: (page, pageSize) => loadPermissions(page, pageSize)
        }}
      />

      {/* 新增/编辑权限弹窗 */}
      <Modal
        title={editingPerm ? '编辑权限' : '新增权限'}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
        maskClosable={false}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="parentId"
            label="上级权限"
            rules={[{ required: true, message: '请选择上级权限' }]}
          >
            <TreeSelect
              treeData={permTreeData}
              placeholder="顶级菜单请选择 0 (无上级)"
              allowClear
              showSearch
              treeDefaultExpandAll
              loading={treeLoading}
            />
          </Form.Item>
          <Form.Item
            name="permName"
            label="权限名称"
            rules={[{ required: true, message: '请输入权限名称' }]}
          >
            <Input placeholder="请输入权限名称" />
          </Form.Item>
          
          <Form.Item
            name="permType"
            label="权限类型"
            rules={[{ required: true, message: '请选择权限类型' }]}
          >
            <Select placeholder="请选择权限类型">
              <Option value="M">目录</Option>
              <Option value="C">菜单</Option>
              <Option value="F">按钮</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="path"
            label="路由地址"
          >
            <Input placeholder="例如：/system/user" />
          </Form.Item>
          <Form.Item
            name="component"
            label="组件路径"
          >
            <Input placeholder="例如：system/user/index" />
          </Form.Item>
          <Form.Item
            name="permCode"
            label="权限标识"
          >
            <Input placeholder="例如：system:user:list" />
          </Form.Item>
          <Form.Item
            name="icon"
            label="菜单图标"
          >
            <Input placeholder="例如：user" />
          </Form.Item>
          <Form.Item
            name="sort"
            label="排序"
            rules={[{ required: true, message: '请输入排序' }]}
          >
            <Input type="number" placeholder="数字越小越靠前" />
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked">
            <Switch checkedChildren="正常" unCheckedChildren="禁用" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default PermissionManagementPage;