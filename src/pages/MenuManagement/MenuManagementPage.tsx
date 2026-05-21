import React, { useState, useEffect, useRef } from 'react';
import {
  Table, Button, Input, message, Modal, Switch, Space, Card, Form, InputNumber, Select, Spin
} from 'antd';
import {
  SearchOutlined, ReloadOutlined, PlusOutlined, EditOutlined, DeleteOutlined
} from '@ant-design/icons';
import request from '../../utils/request';

// 🚨 权限依赖完全对齐
import { useLoginUser } from '@/context/LoginUserContext';
import { usePermission } from '@/hooks/usePermission';
import { PERMISSIONS } from '@/constants/permissions';

const FormItem = Form.Item;

// 菜单实体
interface Menu {
  id: string;
  parentId: string;
  permName: string;
  path?: string;
  component?: string;
  icon?: string;
  permType: 'M' | 'C' | 'F';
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
  const loginUser = useLoginUser();

  // 🚨 权限标识降级链防御
  const canAdd = usePermission(PERMISSIONS?.MENU?.ADD || PERMISSIONS?.PERMISSION?.ADD || 'system:menu:add');
  const canEdit = usePermission(PERMISSIONS?.MENU?.EDIT || PERMISSIONS?.PERMISSION?.EDIT || 'system:menu:edit');
  const canDelete = usePermission(PERMISSIONS?.MENU?.DELETE || PERMISSIONS?.PERMISSION?.DELETE || 'system:menu:delete');
  const canChangeStatus = usePermission(PERMISSIONS?.MENU?.STATUS || PERMISSIONS?.PERMISSION?.STATUS || 'system:menu:changeStatus');

  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusLoadingId, setStatusLoadingId] = useState<string>('');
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

  // ====================== ⚡ 异步数据防闪烁骨架（完全对齐用户管理页） ======================
  if (!loginUser || !loginUser.permissions || loginUser.permissions.length === 0) {
    return (
      <Card bordered={false} style={{ minHeight: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Spin tip="正在配置安全沙箱权限..." size="large" />
      </Card>
    );
  }

  /**
   * 清洗树结构
   */
  const cleanTreeData = (data: Menu[]): MenuTreeNode[] => {
    return data.map(item => {
      const node: MenuTreeNode = { ...item };
      if (item.children && item.children.length > 0) {
        node.children = cleanTreeData(item.children);
      } else {
        node.children = undefined;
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
        const cleanedData = cleanTreeData(list);
        setTreeData(cleanedData);
        const firstLevelIds = cleanedData.map(item => item.id);
        setExpandedRowKeys(firstLevelIds);
      } else {
        message.error(res?.message || '获取菜单失败');
      }
    } catch (err: any) {
      console.error('Fetch Error:', err);
      if (err?.response?.data?.code === 10403 || err?.message?.includes('无权限访问')) {
        message.error('无权限访问');
      } else {
        message.error('加载菜单失败');
      }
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
    setTimeout(() => {
      loadMenus();
    }, 0);
  };

  // 新增菜单
  const handleAdd = () => {
    setModalTitle('新增菜单');
    setCurrentMenu(null);
    form.resetFields();
    form.setFieldsValue({
      parentId: '0',
      permType: 'M',
      status: true, // true 对应正常（后端为 1）
      sort: 0
    });
    setModalVisible(true);
  };

  // 编辑菜单
  const handleEdit = (record: Menu) => {
    setModalTitle('编辑菜单');
    setCurrentMenu(record);
    form.setFieldsValue({
      ...record,
      // ✅ 状态反置纠正：1 状态代表正常，对应 Switch 开关的 true 开
      status: record.status === 1
    });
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
          await request.delete(`/system/menu/${id}`);
          message.success('删除成功');
          loadMenus();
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

  // ====================== ✅ 状态修改逻辑（完全拉齐用户页） ======================
  const handleStatusChange = async (id: string, status: number) => {
    try {
      setStatusLoadingId(id);
      // 调用后端 PUT 接口，对齐用户页传参规范
      await request.put(`/system/menu/${id}/status`, null, {
        params: { status }
      });
      message.success('状态更新成功');

      // ✅ 树结构本地状态 map 局部清洗，彻底同步数据且防止刷新闪烁
      const updateNode = (list: MenuTreeNode[]): MenuTreeNode[] =>
        list.map(node => {
          if (node.id === id) return { ...node, status };
          if (node.children) return { ...node, children: updateNode(node.children) };
          return node;
        });

      setTreeData(prev => updateNode(prev));
    } catch (err) {
      message.error('状态修改失败');
    } finally {
      setStatusLoadingId('');
    }
  };

  // 保存菜单
  const handleSaveMenu = async () => {
    try {
      const values = await form.validateFields();
      const submitData = {
        ...values,
        // ✅ 表单向后端提交时，将 Switch 布尔值正常转成 1 或 0
        status: values.status ? 1 : 0
      };

      if (currentMenu) {
        await request.put(`/system/menu/${currentMenu.id}`, submitData);
        message.success('菜单更新成功');
      } else {
        await request.post('/system/menu', submitData);
        message.success('菜单新增成功');
      }
      setModalVisible(false);
      loadMenus();
    } catch (err) {
      message.error(currentMenu ? '更新失败' : '新增失败');
    }
  };

  // 展平用于弹窗上级菜单选择（防止自身及按钮级循环嵌套）
  const flattenMenuOptions = (list: Menu[]): Menu[] => {
    let result: Menu[] = [];
    list.forEach(item => {
      if (currentMenu && item.id === currentMenu.id) return;
      if (item.permType === 'F') return; // 按钮不能作为父节点
      result.push(item);
      if (item.children) result = result.concat(flattenMenuOptions(item.children));
    });
    return result;
  };

  const menuOptions = flattenMenuOptions(menus);

  // ✅ 完全废弃旧版组件式 Option 写法，拥抱标准配置数组（防止 Antd5 环境挂载白屏）
  const parentSelectOptions = [
    { value: '0', label: '根目录' },
    ...menuOptions.map(item => ({ value: item.id, label: item.permName }))
  ];

  const permTypeOptions = [
    { value: 'M', label: '目录' },
    { value: 'C', label: '菜单' },
    { value: 'F', label: '按钮' }
  ];
  console.log('canChangeStatus:', canChangeStatus);

  // 表格列定义
  const columns = [
    { title: '菜单名称', dataIndex: 'permName', key: 'permName', width: 220 },
    { title: '图标', dataIndex: 'icon', key: 'icon', width: 80, render: (i: string) => i || '-' },
    { title: '路由地址', dataIndex: 'path', key: 'path', width: 180, render: (p: string) => p || '-' },
    { title: '组件路径', dataIndex: 'component', key: 'component', width: 220, render: (c: string) => c || '-' },
    { title: '权限标识', dataIndex: 'permCode', key: 'permCode', width: 200, render: (code: string) => code || '-' },
    {
      title: '类型', dataIndex: 'permType', key: 'permType', width: 100,
      render: (t: string) => ({ M: '目录', C: '菜单', F: '按钮' }[t] || t)
    },
    { title: '排序', dataIndex: 'sort', key: 'sort', width: 80 },

    // ====================== ✅ 状态开关颜色与交互（与用户管理页 100% 对齐） ======================
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (st: number, record: Menu) =>
        canChangeStatus ? (
          <Switch
            checked={st === 1} // 1 代表正常启用
            loading={statusLoadingId === record.id}
            onChange={(val) => handleStatusChange(record.id, val ? 1 : 0)} // val 为开（true）传 1，关传 0
            checkedChildren="正常"
            unCheckedChildren="禁用"
          />
        ) : (
          <span>{st === 1 ? '正常' : '禁用'}</span>
        )
    },

    { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 180, render: (t: string) => t || '-' },
    {
      title: '操作', key: 'action', width: 160, fixed: 'right' as const,
      render: (_: any, record: Menu) => (
        <Space size="small">
          {canEdit && <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>}
          {canDelete && <Button type="link" size="small" danger onClick={() => handleDelete(record.id)}>删除</Button>}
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
        <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>搜索</Button>
        <Button icon={<ReloadOutlined />} onClick={handleReset}>重置</Button>
        {canAdd && <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增菜单</Button>}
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
          expandedRowKeys,
          onExpandedRowsChange: keys => setExpandedRowKeys(keys as string[]),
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
        <Form form={form} layout="vertical">
          {/* ✅ 改用安全且受控的 options 配置数据渲染下拉菜单 */}
          <FormItem label="上级菜单" name="parentId" rules={[{ required: true, message: '请选择上级菜单' }]}>
            <Select placeholder="请选择上级菜单" options={parentSelectOptions} />
          </FormItem>

          <FormItem label="菜单名称" name="permName" rules={[{ required: true, message: '请输入菜单名称' }]}>
            <Input placeholder="请输入菜单名称" />
          </FormItem>

          <FormItem label="菜单类型" name="permType" rules={[{ required: true, message: '请选择菜单类型' }]}>
            <Select placeholder="请选择菜单类型" options={permTypeOptions} />
          </FormItem>

          <FormItem label="路由地址" name="path">
            <Input placeholder="请输入路由地址，例如：/system/menu" />
          </FormItem>

          <FormItem label="组件路径" name="component">
            <Input placeholder="请输入组件路径，例如：system/menu/index" />
          </FormItem>

          <FormItem label="权限标识" name="permCode">
            <Input placeholder="请输入权限标识，例如：system:menu:list" />
          </FormItem>

          <FormItem label="图标" name="icon">
            <Input placeholder="请输入组件图标，例如：MenuOutlined" />
          </FormItem>

          <FormItem label="排序" name="sort" rules={[{ required: true, message: '请填写排序号' }]}>
            <InputNumber style={{ width: '100%' }} min={0} placeholder="值越小越靠前" />
          </FormItem>

          <FormItem label="状态" name="status" valuePropName="checked">
            <Switch checkedChildren="正常" unCheckedChildren="禁用" />
          </FormItem>
        </Form>
      </Modal>
    </Card>
  );
};

export default MenuManagementPage;