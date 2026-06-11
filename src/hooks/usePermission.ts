import { useMemo } from 'react'
import { useAuthStore } from '@/store/useAuthStore'
import type { UserRole } from '@/types'

export function usePermission(permission?: string | string[]) {
  const user = useAuthStore((state) => state.user)
  const hasPermission = useAuthStore((state) => state.hasPermission)

  const canAccess = useMemo(() => {
    if (!permission) return true
    return hasPermission(permission)
  }, [permission, hasPermission])

  const isAdmin = useMemo(() => user?.role === 'admin', [user])
  const isManager = useMemo(
    () => user?.role === 'admin' || user?.role === 'manager',
    [user]
  )

  const checkRole = (role: UserRole | UserRole[]) => {
    if (!user) return false
    const roles = Array.isArray(role) ? role : [role]
    return roles.includes(user.role)
  }

  return {
    canAccess,
    isAdmin,
    isManager,
    checkRole,
    user,
  }
}
