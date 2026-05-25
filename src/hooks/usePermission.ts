import useAuthStore from '@/store';
import { useMemo } from 'react';

export function usePermission(permission: string): boolean {
  const { permissions } = useAuthStore();

  return useMemo(() => {
    if (!permissions?.length) {
      return false;
    }

    if (permissions.includes('*:*:*')) {
      return true;
    }

    return permissions.includes(permission);
  }, [permissions, permission]);
}
