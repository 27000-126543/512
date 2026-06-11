import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Reservation } from '@/types'
import { mockReservations } from '@/mock/reservations'

interface ReservationState {
  reservations: Reservation[]
  loading: boolean
  fetchReservations: () => Promise<void>
  addReservation: (reservation: Omit<Reservation, 'id' | 'createdAt'>) => void
  cancelReservation: (id: string, reason?: string) => void
  getReservationsByUser: (userId: string) => Reservation[]
  getReservationsByInstrument: (instrumentId: string) => Reservation[]
  approveReservation: (id: string) => void
  rejectReservation: (id: string, reason?: string) => void
}

const currentUserId = 'u003'

export const useReservationStore = create<ReservationState>()(
  persist(
    (set, get) => ({
      reservations: [],
      loading: false,

      fetchReservations: async () => {
        set({ loading: true })
        await new Promise((resolve) => setTimeout(resolve, 500))
        set({ reservations: mockReservations, loading: false })
      },

      addReservation: (reservation) => {
        const newReservation: Reservation = {
          ...reservation,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ reservations: [newReservation, ...state.reservations] }))
      },

      cancelReservation: (id, reason) => {
        set((state) => ({
          reservations: state.reservations.map((r) =>
            r.id === id ? { ...r, status: 'cancelled' as const, cancelReason: reason, cancelledAt: new Date().toISOString() } : r
          ),
        }))
      },

      getReservationsByUser: (userId) => {
        return get().reservations.filter((r) => r.userId === userId)
      },

      getReservationsByInstrument: (instrumentId) => {
        return get().reservations.filter((r) => r.instrumentId === instrumentId)
      },

      approveReservation: (id) => {
        set((state) => ({
          reservations: state.reservations.map((r) =>
            r.id === id ? {
              ...r,
              status: 'approved' as const,
              approvedBy: currentUserId,
              approvedAt: new Date().toISOString(),
            } : r
          ),
        }))
      },

      rejectReservation: (id, reason) => {
        set((state) => ({
          reservations: state.reservations.map((r) =>
            r.id === id ? {
              ...r,
              status: 'rejected' as const,
              rejectedBy: currentUserId,
              rejectedAt: new Date().toISOString(),
              rejectReason: reason,
            } : r
          ),
        }))
      },
    }),
    {
      name: 'reservation-storage',
    }
  )
)
