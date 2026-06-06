export const PERMISSIONS = {
  ROLE: {
    LIST: 'system:role:list',          // 列表权限，页面访问控制
    ADD: 'system:role:add',            // 新增按钮
    EDIT: 'system:role:edit',          // 编辑按钮
    DELETE: 'system:role:delete',      // 删除按钮
    BATCH_DELETE: 'system:role:batchDelete', // 批量删除按钮
    ASSIGN: 'system:role:assign',      // 分配权限
    STATUS: 'system:role:changeStatus' // 改变状态按钮
  },
  USER: {
    LIST: 'system:user:list',           // 列表访问
    EDIT: 'system:user:edit',            // 编辑
    DELETE: 'system:user:delete',        // 删除
    BATCH_DELETE: 'system:user:batchDelete', // 批量删除
    ASSIGN: 'system:user:assign',      // 分配角色
    RESET_PWD: 'system:user:resetPwd',   // 重置密码
    STATUS: 'system:user:changeStatus'   // 修改状态
  },
  PERMISSION: {
    LIST: 'system:permission:list',           // 列表权限，页面访问控制
    ADD: 'system:permission:add',             // 新增按钮
    EDIT: 'system:permission:edit',           // 编辑按钮
    DELETE: 'system:permission:delete',       // 删除按钮
    STATUS: 'system:permission:changeStatus' // 改变状态按钮
  },
  // 👇 新增：菜单管理模块（完全对齐你的项目规范）
  MENU: {
    LIST: 'system:menu:list',           // 列表权限，页面访问控制
    ADD: 'system:menu:add',             // 新增按钮
    EDIT: 'system:menu:edit',           // 编辑按钮
    DELETE: 'system:menu:delete',       // 删除按钮
    STATUS: 'system:menu:changeStatus'  // 改变状态按钮
  },

  // 👇 新增：在线用户模块（完全对齐你的项目规范）
  ONLINE_USER: {
    LIST: 'system:online:list',             // 在线用户列表访问
    FORCE_LOGOUT: 'system:online:forceLogout', // 强制下线
    REDIS_LIST: 'system:online:redis:list',    // Redis面板查看
    REDIS_DELETE: 'system:online:redis:delete'  // 删除Redis Key
  },
  /** 登录日志 */
  LOGIN_LOG: {
    LIST: 'system:loginlog:list',
    EXPORT: 'system:loginlog:export',
    CLEAR: 'system:loginlog:clear',
  },
  /** 操作日志 */
  OPER_LOG: {
    LIST: 'system:operlog:list',
    EXPORT: 'system:operlog:export',
  },

  /** 商品管理 */
  GOODS_CATEGORY: {
    LIST: 'goods:category:list',
    ADD: 'goods:category:add',
    EDIT: 'goods:category:edit',
    DELETE: 'goods:category:delete',
    BATCH_DELETE: 'goods:category:batchDelete',
    STATUS: 'goods:category:changeStatus',
    BATCH_STATUS: 'goods:category:batchStatus',
  },
  GOODS_BRAND: {
    LIST: 'goods:brand:list',
    ADD: 'goods:brand:add',
    EDIT: 'goods:brand:edit',
    DELETE: 'goods:brand:delete',
    BATCH_DELETE: 'goods:brand:batchDelete',
    STATUS: 'goods:brand:changeStatus',
  },
  GOODS_PRODUCT: {
    LIST: 'goods:product:list',
    ADD: 'goods:product:add',
    EDIT: 'goods:product:edit',
    DELETE: 'goods:product:delete',
    BATCH_DELETE: 'goods:product:batchDelete',
    SHELF: 'goods:product:changeShelf',
    BATCH_SHELF: 'goods:product:batchShelf',
    IMPORT: 'goods:product:import',
    EXPORT: 'goods:product:export',
  },
  /** 库存管理 */
  STOCK_LIST: {
    LIST: 'inventory:stock:list',
    EDIT: 'inventory:stock:edit',
    DETAIL: 'inventory:stock:detail',
  },
  STOCK_RECEIPT: {
    LIST: 'inventory:stockin:list',
    ADD: 'inventory:stockin:add',
    DETAIL: 'inventory:stockin:detail',
  },
  STOCK_OUTBOUND: {
    LIST: 'inventory:stockout:list',
    ADD: 'inventory:stockout:add',
    DETAIL: 'inventory:stockout:detail',
  },
  STOCK_WARN: {
    LIST: 'inventory:warn:list',
    EDIT: 'inventory:warn:edit',
    DETAIL: 'inventory:warn:detail',
    RECEIPT: 'inventory:warn:receipt',
  },
  STOCK_FLOW: {
    LIST: 'inventory:flow:list',
    DETAIL: 'inventory:flow:detail',
    EXPORT: 'inventory:flow:export',
  },
  /** 订单管理 */
  ORDER_LIST: {
    LIST: 'order:info:list',
    ADD: 'order:info:add',
    PAY: 'order:info:pay',
    CANCEL: 'order:info:cancel',
    RECEIVE: 'order:info:receive',
  },
  ORDER_DELIVERY: {
    LIST: 'order:delivery:list',
    DELIVERY: 'order:delivery:delivery',
  },
  ORDER_REFUND: {
    LIST: 'order:refund:list',
    APPLY: 'order:refund:apply',
    APPROVE: 'order:refund:approve',
    REJECT: 'order:refund:reject',
  },
  /** 系统监控 */
  MONITOR_REDIS: {
    VIEW: 'monitor:redis:view',
  },
  MONITOR_SERVER: {
    VIEW: 'monitor:server:view',
  },
  MONITOR_API: {
    LIST: 'monitor:api:list',
  },
  /** 门店销售 */
  SHOP_MANAGE: {
    LIST: 'shop:manage',
  },
  SHOP_VIEW: {
    LIST: 'shop:view',
  },
  SHOP_PRODUCT: {
    LIST: 'shop:product:list',
  },
  SHOP_SALE: {
    LIST: 'shop:sale:list',
  },
};