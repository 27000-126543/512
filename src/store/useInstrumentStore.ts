import { create } from 'zustand'
import type { Instrument, InstrumentCategory } from '@/types'
import { mockInstruments } from '@/mock/instruments'

interface InstrumentState {
  instruments: Instrument[]
  loading: boolean
  fetchInstruments: () => Promise<void>
  addInstrument: (instrument: Instrument) => void
  getInstrumentById: (id: string) => Instrument | undefined
  getInstrumentsByCategory: (category: InstrumentCategory) => Instrument[]
  getAvailableInstruments: () => Instrument[]
  updateInstrument: (id: string, data: Partial<Instrument>) => void
}

export const useInstrumentStore = create<InstrumentState>()((set, get) => ({
  instruments: [],
  loading: false,

  fetchInstruments: async () => {
    set({ loading: true })
    await new Promise((resolve) => setTimeout(resolve, 300))
    set({ instruments: mockInstruments, loading: false })
  },

  addInstrument: (instrument) => {
    set((state) => ({ instruments: [instrument, ...state.instruments] }))
  },

  getInstrumentById: (id) => {
    return get().instruments.find((i) => i.id === id)
  },

  getInstrumentsByCategory: (category) => {
    return get().instruments.filter((i) => i.category === category)
  },

  getAvailableInstruments: () => {
    return get().instruments.filter((i) => i.status === 'available')
  },

  updateInstrument: (id, data) => {
    set((state) => ({
      instruments: state.instruments.map((i) =>
        i.id === id ? { ...i, ...data } : i
      ),
    }))
  },
}))
