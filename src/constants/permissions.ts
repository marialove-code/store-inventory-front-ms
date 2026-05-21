// constants/permissions.ts

export const PERMISSIONS = {
    ROLE: {
      LIST: 'system:role:list',          // 列表权限，页面访问控制
      ADD: 'system:role:add',            // 新增按钮
      EDIT: 'system:role:edit',          // 编辑按钮
      DELETE: 'system:role:delete',  // 删除按钮
      ASSIGN: 'system:role:assign',     // 分配权限
      STATUS: 'system:role:changeStatus' // 改变状态按钮
    },
    USER: {
      LIST: 'system:user:list',           // 列表权限，页面访问控制
      ADD: 'system:user:add',             // 新增按钮
      EDIT: 'system:user:edit',           // 编辑按钮
      DELETE: 'system:user:delete',   
      ASSIGN: 'system:user:assign',     // 分配角色
      RESET_PWD: 'system:user:resetPwd',  // 重置密码按钮
      STATUS: 'system:user:changeStatus'  // 改变状态按钮
    }
  };