import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserRole, LoginResponse } from '@/types'
import { getUserByUsername } from '@/mock/users'
import { ROLE_PERMISSIONS, ROLE_LABELS } from '@/types/user'

const ROLE_HIERARCHY: Record<UserRole, number> = {
  admin: 4,
  manager: 3,
  researcher: 2,
  technician: 1,
}

interface AuthState {
  user: Omit<User, 'password'> | null
  token: string | null
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  hasPermission: (permission: string | string[]) => boolean
  hasRole: (role: UserRole | UserRole[]) => boolean
  getRoleLabel: () => string
}

const userToResponse = (user: User): Omit<User, 'password'> => {
  const { password, ...rest } = user
  return rest
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (username: string, password: string) => {
        await new Promise((resolve) => setTimeout(resolve, 800))

        const foundUser = getUserByUsername(username)
        if (foundUser && foundUser.password === password && foundUser.status === 'active') {
          const token = 'mock-token-' + Date.now()
          set({ user: userToResponse(foundUser), token, isAuthenticated: true })
          return true
        }
        return false
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false })
      },

      hasPermission: (permission) => {
        const { user } = get()
        if (!user) return false
        if (user.role === 'admin') return true

        const permissions = ROLE_PERMISSIONS[user.role] || []
        const requiredPermissions = Array.isArray(permission) ? permission : [permission]
        return requiredPermissions.every((p) => permissions.includes(p))
      },

      hasRole: (role) => {
        const { user } = get()
        if (!user) return false
        const requiredRoles = Array.isArray(role) ? role : [role]
        const userLevel = ROLE_HIERARCHY[user.role]
        return requiredRoles.some((r) => userLevel >= ROLE_HIERARCHY[r])
      },

      getRoleLabel: () => {
        const { user } = get()
        if (!user) return ''
        return ROLE_LABELS[user.role] || ''
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)
