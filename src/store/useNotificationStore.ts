import { create } from 'zustand'
import type { Notification } from '@/types'
import { mockNotifications } from '@/mock/notifications'

interface NotificationState {
  notifications: Notification[]
  unreadCount: number
  loading: boolean
  fetchNotifications: () => Promise<void>
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  getUnreadCount: () => number
}

export const useNotificationStore = create<NotificationState>()((set, get) => ({
  notifications: [],
  unreadCount: 0,
  loading: false,

  fetchNotifications: async () => {
    set({ loading: true })
    await new Promise((resolve) => setTimeout(resolve, 300))
    const notifications = mockNotifications
    set({
      notifications,
      unreadCount: notifications.filter((n) => !(n.read)).length,
      loading: false,
    })
  },

  markAsRead: (id) => {
    set((state) => {
      const notifications = state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
      return {
        notifications,
        unreadCount: notifications.filter((n) => !(n.read)).length,
      }
    })
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    }))
  },

  getUnreadCount: () => {
    return get().notifications.filter((n) => !(n.read)).length
  },
}))
