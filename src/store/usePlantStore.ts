import { create } from 'zustand'
import type { Plant, PlantSummary, PlantRankingItem, ProvinceData } from '@/types'
import { mockPlants, getPlantSummary, getPlantRanking } from '@/mock/plants'

const PROVINCE_CODE_MAP: Record<string, string> = {
  '北京': 'beijing', '天津': 'tianjin', '河北': 'hebei', '山西': 'shanxi', '内蒙古': 'neimenggu',
  '辽宁': 'liaoning', '吉林': 'jilin', '黑龙江': 'heilongjiang', '上海': 'shanghai', '江苏': 'jiangsu',
  '浙江': 'zhejiang', '安徽': 'anhui', '福建': 'fujian', '江西': 'jiangxi', '山东': 'shandong',
  '河南': 'henan', '湖北': 'hubei', '湖南': 'hunan', '广东': 'guangdong', '广西': 'guangxi',
  '海南': 'hainan', '重庆': 'chongqing', '四川': 'sichuan', '贵州': 'guizhou', '云南': 'yunnan',
  '西藏': 'xizang', '陕西': 'shaanxi', '甘肃': 'gansu', '青海': 'qinghai', '宁夏': 'ningxia', '新疆': 'xinjiang',
}

interface PlantState {
  selectedProvince: string
  plants: Plant[]
  selectedPlant: Plant | null
  summary: PlantSummary
  topRanking: PlantRankingItem[]
  bottomRanking: PlantRankingItem[]
  provinceData: ProvinceData[]
  loading: boolean
  setSelectedProvince: (province: string) => void
  setSelectedPlant: (plant: Plant | null) => void
  fetchPlants: () => Promise<void>
  fetchSummary: () => Promise<void>
  fetchRanking: () => Promise<void>
  fetchProvinceData: () => Promise<void>
  updateRealtimeData: () => void
  loadAll: () => Promise<void>
}

export const usePlantStore = create<PlantState>((set, get) => ({
  selectedProvince: '全国',
  plants: [],
  selectedPlant: null,
  summary: {
    totalCapacity: 0,
    todayGeneration: 0,
    currentPower: 0,
    averagePR: 0,
    plantCount: 0,
    normalCount: 0,
    warningCount: 0,
    faultCount: 0,
  },
  topRanking: [],
  bottomRanking: [],
  provinceData: [],
  loading: false,

  setSelectedProvince: (province) => {
    set({ selectedProvince: province })
    get().fetchPlants()
    get().fetchSummary()
  },

  setSelectedPlant: (plant) => set({ selectedPlant: plant }),

  fetchPlants: async () => {
    set({ loading: true })
    await new Promise((resolve) => setTimeout(resolve, 300))
    const { selectedProvince } = get()
    const filtered = selectedProvince === '全国'
      ? mockPlants
      : mockPlants.filter((p) => p.province === selectedProvince)
    set({ plants: filtered, loading: false })
  },

  fetchSummary: async () => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    const { selectedProvince } = get()
    set({ summary: getPlantSummary(selectedProvince) })
  },

  fetchRanking: async () => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    const allRanking = getPlantRanking('pr', 'desc')
    set({
      topRanking: allRanking.slice(0, 5),
      bottomRanking: allRanking.slice(-5).reverse().map((r, i) => ({ ...r, rank: allRanking.length - 4 + i })),
    })
  },

  fetchProvinceData: async () => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    const provinceMap = new Map<string, ProvinceData>()

    mockPlants.forEach((plant) => {
      const existing = provinceMap.get(plant.province)
      if (existing) {
        existing.capacity += plant.capacity
        existing.generation += plant.todayGeneration
        existing.plantCount += 1
        existing.averagePR = (existing.averagePR * (existing.plantCount - 1) + plant.pr) / existing.plantCount
      } else {
        provinceMap.set(plant.province, {
          name: plant.province,
          code: PROVINCE_CODE_MAP[plant.province] || '',
          capacity: plant.capacity,
          generation: plant.todayGeneration,
          plantCount: 1,
          averagePR: plant.pr,
        })
      }
    })

    set({ provinceData: Array.from(provinceMap.values()) })
  },

  updateRealtimeData: () => {
    set((state) => ({
      plants: state.plants.map((plant) => ({
        ...plant,
        currentPower: +(plant.currentPower + (Math.random() - 0.5) * 2).toFixed(2),
        todayGeneration: +(plant.todayGeneration + Math.random() * 0.5).toFixed(2),
      })),
      summary: {
        ...state.summary,
        currentPower: +(state.summary.currentPower + (Math.random() - 0.5) * 5).toFixed(2),
        todayGeneration: +(state.summary.todayGeneration + Math.random() * 2).toFixed(2),
      },
    }))
  },

  loadAll: async () => {
    set({ loading: true })
    await Promise.all([
      get().fetchPlants(),
      get().fetchSummary(),
      get().fetchRanking(),
      get().fetchProvinceData(),
    ])
    set({ loading: false })
  },
}))
