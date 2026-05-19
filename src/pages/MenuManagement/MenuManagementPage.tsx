import React, { useState, useEffect, useRef } from 'react';
import {
  Table, Button, Input, message, Modal, Switch, Space, Card, Form, InputNumber, Select
} from 'antd';
import {
  SearchOutlined, ReloadOutlined, PlusOutlined, EditOutlined
} from '@ant-design/icons';
import request from '../../utils/request';

const { Option } = Select;
const FormItem = Form.Item;

// 菜单实体
interface Menu {
  id: string;
  parentId: string;
  permName: string; 
  path?: string;
  component?: string;
  icon?: string;
  permType: 'M' | 'C' | 'F'; // M:目录, C:菜单, F:按钮
  permCode?: string;
  sort: number;
  status: number;
  createTime?: string;
  children?: Menu[];
}

// 树形节点类型
interface MenuTreeNode extends Menu {
  children?: MenuTreeNode[];
}

const MenuManagementPage: React.FC = () => {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({ keyword: '' });
  const [treeData, setTreeData] = useState<MenuTreeNode[]>([]);

  // 控制菜单展开状态
  const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);

  // 弹窗状态
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('新增菜单');
  const [form] = Form.useForm();
  const [currentMenu, setCurrentMenu] = useState<Menu | null>(null);

  const dataFetchedRef = useRef(false);

  /**
   * 清洗树结构：如果 children 为空数组，将其设为 undefined，避免 Antd 表格显示无意义的展开箭头
   */
  const cleanTreeData = (data: Menu[]): MenuTreeNode[] => {
    return data.map(item => {
      const node: MenuTreeNode = { ...item };
      if (item.children && item.children.length > 0) {
        node.children = cleanTreeData(item.children);
      } else {
        node.children = undefined; // 斩断空子集，隐藏展开 [+ ] 图标
      }
      return node;
    });
  };

  /**
   * 加载菜单列表
   */
  const loadMenus = async () => {
    setLoading(true);
    try {
      const res: any = await request.get('/system/menu/list', {
        params: { keyword: searchParams.keyword }
      });

      if (res?.code === 200) {
        const list: Menu[] = res.data || [];
        setMenus(list);
        
        // 清洗数据并设置表格源
        const cleanedData = cleanTreeData(list);
        setTreeData(cleanedData);

        // 【核心修复】默认只展开一级菜单：提取第一层所有节点的 id
        const firstLevelIds = cleanedData.map(item => item.id);
        setExpandedRowKeys(firstLevelIds);
      } else {
        message.error(res?.message || '获取菜单失败');
      }
    } catch (err: any) {
      console.error('Fetch Error:', err);
      message.error('加载菜单失败，请检查网络或登录状态');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    loadMenus();
  }, []);

  // 搜索
  const handleSearch = () => {
    loadMenus();
  };

  // 重置
  const handleReset = () => {
    setSearchParams({ keyword: '' });
    // 注意：这里由于 setState 是异步的，直接传空对象去查询
    setLoading(true);
    request.get('/system/menu/list', { params: { keyword: '' } })
      .then((res: any) => {
        if (res?.code === 200) {
          const list = res.data || [];
          const cleaned = cleanTreeData(list);
          setMenus(list);
          setTreeData(cleaned);
          setExpandedRowKeys(cleaned.map(item => item.id));
        }
      })
      .finally(() => setLoading(false));
  };

  // 新增菜单
  const handleAdd = () => {
    setModalTitle('新增菜单');
    setCurrentMenu(null);
    form.resetFields();
    form.setFieldsValue({
      parentId: '0',
      permType: 'M',
      status: 1,
      sort: 0
    });
    setModalVisible(true);
  };

  // 编辑菜单
  const handleEdit = (record: Menu) => {
    setModalTitle('编辑菜单');
    setCurrentMenu(record);
    form.setFieldsValue({ ...record });
    setModalVisible(true);
  };

  // 删除菜单
  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '删除后该菜单及其所有子菜单都将被移除，且无法恢复，确定继续吗？',
      okText: '确定删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await request.delete(`/sysMenu/${id}`);
          message.success('删除成功');
          loadMenus();
        } catch (err: any) {
          message.error('删除失败');
        }
      }
    });
  };

  // 修改状态
  const handleStatusChange = async (id: string, status: number) => {
    try {
      await request.put(`/sysMenu/${id}/status`, null, { params: { status } });
      message.success('状态更新成功');
      loadMenus();
    } catch (err: any) {
      message.error('状态修改失败');
    }
  };

  // 保存菜单
  const handleSaveMenu = async () => {
    try {
      const params = await form.validateFields();
      if (currentMenu) {
        await request.put(`/sysMenu/${currentMenu.id}`, params);
        message.success('菜单更新成功');
      } else {
        await request.post('/sysMenu', params);
        message.success('菜单新增成功');
      }
      setModalVisible(false);
      loadMenus();
    } catch (err: any) {
      // 表单校验失败或请求失败
    }
  };

  // 表格列定义
  const columns = [
    {
      title: '菜单名称',
      dataIndex: 'permName',
      key: 'permName',
      width: 220
    },
    {
      title: '图标',
      dataIndex: 'icon',
      key: 'icon',
      width: 80,
      render: (i: string) => i || '-'
    },
    {
      title: '路由地址',
      dataIndex: 'path',
      key: 'path',
      width: 180,
      render: (p: string) => p || '-'
    },
    {
      title: '组件路径',
      dataIndex: 'component',
      key: 'component',
      width: 220,
      render: (c: string) => c || '-'
    },
    {
      title: '权限标识',
      dataIndex: 'permCode',
      key: 'permCode',
      width: 200,
      render: (code: string) => code || '-'
    },
    {
      title: '类型',
      dataIndex: 'permType',
      key: 'permType',
      width: 100,
      render: (t: string) => {
        // 【核心修复】对应后端的真实映射关系：M为目录，C为菜单，F为按钮
        const map: Record<string, string> = { M: '目录', C: '菜单', F: '按钮' };
        return map[t] || t;
      }
    },
    {
      title: '排序',
      dataIndex: 'sort',
      key: 'sort',
      width: 80
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (st: number, record: Menu) => (
        <Switch
          checked={st === 1}
          onChange={(val) => handleStatusChange(record.id, val ? 1 : 0)}
          checkedChildren="正常"
          unCheckedChildren="禁用"
        />
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 180,
      render: (time: string) => time || '-'
    },
    {
      title: '操作',
      key: 'action',
      width: 220,
      render: (_: any, record: Menu) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record.id)}>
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
          placeholder="菜单名称"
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
          新增菜单
        </Button>
      </div>

      {/* 树形表格 */}
      <Table<MenuTreeNode>
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={treeData}
        pagination={false}
        scroll={{ x: 1500 }}
        expandable={{
          expandedRowKeys: expandedRowKeys,
          onExpandedRowsChange: (keys) => setExpandedRowKeys(keys as string[]),
          expandRowByClick: false, // 建议改为 false，点击行整行触发容易误触编辑/状态开关
        }}
      />

      {/* 新增/编辑弹窗 */}
      <Modal
        title={modalTitle}
        open={modalVisible}
        onOk={handleSaveMenu}
        onCancel={() => setModalVisible(false)}
        maskClosable={false}
        width={600}
      >
        <Form form={form} labelCol={{ span: 5 }} wrapperCol={{ span: 19 }}>
          <FormItem label="上级菜单" name="parentId">
            <Select placeholder="请选择上级菜单" allowClear>
              <Option value="0">根目录</Option>
              {menus.map(item => (
                <Option key={item.id} value={item.id}>{item.permName}</Option>
              ))}
            </Select>
          </FormItem>

          <FormItem label="菜单名称" name="permName" rules={[{ required: true, message: '请输入菜单名称' }]}>
            <Input placeholder="请输入菜单名称" />
          </FormItem>

          <FormItem label="菜单类型" name="permType" rules={[{ required: true }]}>
            <Select>
              <Option value="M">目录</Option>
              <Option value="C">菜单</Option>
              <Option value="F">按钮</Option>
            </Select>
          </FormItem>

          <FormItem label="路由地址" name="path">
            <Input placeholder="/system/menu" />
          </FormItem>

          <FormItem label="组件路径" name="component">
            <Input placeholder="system/menu/index" />
          </FormItem>

          <FormItem label="权限标识" name="permCode">
            <Input placeholder="system:menu:list" />
          </FormItem>

          <FormItem label="图标" name="icon">
            <Input placeholder="MenuOutlined" />
          </FormItem>

          <FormItem label="排序" name="sort">
            <InputNumber style={{ width: '100%' }} min={0} />
          </FormItem>

          <FormItem label="状态" name="status">
            <Select>
              <Option value={1}>正常</Option>
              <Option value={0}>禁用</Option>
            </Select>
          </FormItem>
        </Form>
      </Modal>
    </Card>
  );
};

export default MenuManagementPage;