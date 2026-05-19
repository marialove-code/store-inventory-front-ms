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
  TreeSelect,
  Spin
} from 'antd';

import type { ColumnsType } from 'antd/es/table';
import type { DataNode } from 'antd/es/tree';

import {
  SearchOutlined,
  ReloadOutlined,
  DeleteOutlined,
  PlusOutlined,
  EditOutlined
} from '@ant-design/icons';

import request from '../../utils/request';

const { Text } = Typography;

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

  /**
   * 基础状态
   */
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const [searchParams, setSearchParams] = useState({
    keyword: ''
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

  /**
   * 加载权限列表
   */
  const loadPermissions = async (pageNum = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const res = await request.get('/sysPermission/list', {
        params: {
          keyword: searchParams.keyword,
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
      message.error('加载权限列表失败');
    } finally {
      setLoading(false);
    }
  };

  /**
   * 加载权限树（用于上级选择）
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
            value: node.id, // TreeSelect 需要 value 属性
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

  /**
   * 页面初始化
   */
  useEffect(() => {
    loadPermissions();
    loadPermTree();
  }, []);

  /**
   * 搜索
   */
  const handleSearch = () => {
    loadPermissions(1, pagination.pageSize);
  };

  /**
   * 重置
   */
  const handleReset = () => {
    setSearchParams({ keyword: '' });
    setSelectedRowKeys([]);
    loadPermissions(1, 10);
  };

  /**
   * 打开新增
   */
  const handleAdd = () => {
    setEditingPerm(null);
    form.resetFields();
    // 默认值：类型为菜单(C)，状态为正常
    form.setFieldsValue({ status: true, permType: 'C', sort: 0 });
    setModalVisible(true);
  };

  /**
   * 打开编辑
   */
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

  /**
   * 保存权限
   */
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
      // 保存后刷新上级树，避免新增后上级列表没更新
      loadPermTree();
    } catch (err) {
      message.error(editingPerm ? '编辑失败' : '新增失败');
    }
  };

  /**
   * 删除权限
   */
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
          message.error('删除失败');
        }
      }
    });
  };

  /**
   * 表格列配置
   */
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
      render: (st) => (
        <Switch checked={st === 1} checkedChildren="正常" unCheckedChildren="禁用" disabled />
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
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="link"
            size="small"
            danger
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </Space>
      )
    }
  ];

  return (
    <Card bordered={false} style={{ minHeight: '100%' }}>
      {/* 搜索栏 */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <Input
          placeholder="输入权限名称查询"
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
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          新增权限
        </Button>
        {selectedRowKeys.length > 0 && (
          <Text type="secondary">已选 {selectedRowKeys.length} 项</Text>
        )}
      </div>

      {/* 列表表格 */}
      <Table<Permission>
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={permissions}
        scroll={{ x: 1200 }}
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
          onChange: (page, pageSize) => loadPermissions(page, pageSize)
        }}
      />

      {/* 新增/编辑权限模态框 */}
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
            <Input.Group>
              <Form.Item name="permType" noStyle>
                <select style={{ width: '100%', height: 32, borderRadius: 6, border: '1px solid #d9d9d9', padding: '0 11px' }}>
                  <option value="M">目录</option>
                  <option value="C">菜单</option>
                  <option value="F">按钮</option>
                </select>
              </Form.Item>
            </Input.Group>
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