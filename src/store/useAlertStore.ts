import { create } from 'zustand'
import type { Alert, AlertLevel, AlertStatus, AlertStep, ApproveAlertRequest } from '@/types'
import { mockAlerts, filterAlerts, getAlertById } from '@/mock/alerts'

interface AlertState {
  alerts: Alert[]
  loading: boolean
  selectedLevel: AlertLevel | 'all'
  selectedStatus: AlertStatus | 'all'
  fetchAlerts: () => Promise<void>
  approveAlert: (id: string, request: ApproveAlertRequest) => Promise<void>
  rejectAlert: (id: string, request: ApproveAlertRequest) => Promise<void>
  addAlert: (alert: Omit<Alert, 'id' | 'status' | 'createdAt' | 'currentStep' | 'approvals'>) => void
  setSelectedLevel: (level: AlertLevel | 'all') => void
  setSelectedStatus: (status: AlertStatus | 'all') => void
  getFilteredAlerts: () => Alert[]
  getPendingCount: () => number
  getAlertById: (id: string) => Alert | undefined
}

const ROLE_STEP_MAP: Record<string, AlertStep> = {
  leader: 0,
  manager: 1,
  director: 2,
}

export const useAlertStore = create<AlertState>((set, get) => ({
  alerts: [],
  loading: false,
  selectedLevel: 'all',
  selectedStatus: 'all',

  fetchAlerts: async () => {
    set({ loading: true })
    await new Promise((resolve) => setTimeout(resolve, 500))
    set({ alerts: mockAlerts, loading: false })
  },

  approveAlert: async (id: string, request: ApproveAlertRequest) => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    set((state) => ({
      alerts: state.alerts.map((alert) => {
        if (alert.id !== id) return alert

        const newApprovals = [...alert.approvals]
        newApprovals[request.step] = {
          ...newApprovals[request.step],
          approved: true,
          comment: request.comment,
          approvedAt: new Date().toISOString(),
          userName: '当前用户',
        }

        const nextStep = (request.step + 1) as AlertStep
        const isCompleted = nextStep >= 3

        return {
          ...alert,
          approvals: newApprovals,
          currentStep: isCompleted ? 3 : nextStep,
          status: isCompleted ? 'approved' : 'processing',
          resolvedAt: isCompleted ? new Date().toISOString() : undefined,
        }
      }),
    }))
  },

  rejectAlert: async (id: string, request: ApproveAlertRequest) => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    set((state) => ({
      alerts: state.alerts.map((alert) => {
        if (alert.id !== id) return alert

        const newApprovals = [...alert.approvals]
        newApprovals[request.step] = {
          ...newApprovals[request.step],
          approved: false,
          comment: request.comment,
          approvedAt: new Date().toISOString(),
          userName: '当前用户',
        }

        return {
          ...alert,
          approvals: newApprovals,
          status: 'rejected',
        }
      }),
    }))
  },

  addAlert: (alert) => {
    const newAlert: Alert = {
      ...alert,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      currentStep: 0,
      approvals: [
        { step: 0, role: 'leader' },
        { step: 1, role: 'manager' },
        { step: 2, role: 'director' },
      ],
    }
    set((state) => ({ alerts: [newAlert, ...state.alerts] }))
  },

  setSelectedLevel: (level) => set({ selectedLevel: level }),
  setSelectedStatus: (status) => set({ selectedStatus: status }),

  getFilteredAlerts: () => {
    const { alerts, selectedLevel, selectedStatus } = get()
    return alerts.filter((alert) => {
      if (selectedLevel !== 'all' && alert.level !== selectedLevel) return false
      if (selectedStatus !== 'all' && alert.status !== selectedStatus) return false
      return true
    })
  },

  getPendingCount: () => {
    return get().alerts.filter((a) => a.status === 'pending' || a.status === 'processing').length
  },

  getAlertById: (id) => {
    return get().alerts.find((a) => a.id === id) || getAlertById(id)
  },
}))

export { ROLE_STEP_MAP }
