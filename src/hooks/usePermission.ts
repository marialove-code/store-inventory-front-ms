import { useLoginUser } from '@/context/LoginUserContext';
import { useMemo } from 'react';

export function usePermission(permission: string): boolean {
  const loginUser = useLoginUser();

  // 🛠️ 用 useMemo 监听 loginUser 的变化，强制打破异步闭包
  return useMemo(() => {
    // 1. 安全校验
    if (!loginUser || !loginUser.permissions) {
      return false;
    }

    const permissions = loginUser.permissions;

    // 2. 超级管理员通配符
    if (permissions.includes('*:*:*')) {
      return true;
    }

    // 3. 精确匹配
    return permissions.includes(permission);
    
  }, [loginUser, permission]); // 👈 只要用户信息变了，这里会重新计算并强制通知页面渲染
}