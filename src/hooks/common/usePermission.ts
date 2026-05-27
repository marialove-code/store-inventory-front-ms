import { useMemo } from 'react';
import { useAuthStore } from '@/store';
import { hasPermission } from '@/utils/permission';

export function usePermission(permission: string): boolean {
  const permissions = useAuthStore((s) => s.permissions);
  return useMemo(() => hasPermission(permissions, permission), [permissions, permission]);
}
