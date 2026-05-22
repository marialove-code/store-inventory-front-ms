// 只替换这里：context → zustand store
import useAuthStore from '@/store/useAuthStore';
import { useMemo } from 'react';

export function usePermission(permission: string): boolean {
  // 从 zustand 获取权限列表
  const { permissions } = useAuthStore();

  // 🛠️ 原有逻辑完全保留！一模一样！
  return useMemo(() => {
    // 1. 安全校验
    if (!permissions) {
      return false;
    }

    // 2. 超级管理员通配符
    if (permissions.includes('*:*:*')) {
      return true;
    }

    // 3. 精确匹配
    return permissions.includes(permission);
    
  }, [permissions, permission]);
}