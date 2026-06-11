import { useMemo } from 'react'

export interface LineChartDataPoint {
  name: string
  value: number
  time?: string
  [key: string]: string | number | undefined
}

export interface BarChartDataPoint {
  name: string
  value: number
}

export interface PieChartDataPoint {
  name: string
  value: number
  color?: string
}

export type TimeRange = '24h' | '7d' | '30d' | '1y'

function generateHourlyUsageData(): LineChartDataPoint[] {
  const data: LineChartDataPoint[] = []
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0')
    const baseValue = Math.sin((i - 6) / 24 * Math.PI * 2) * 4 + 4
    data.push({
      name: `${hour}:00`,
      time: `${hour}:00`,
      value: +Math.max(0, baseValue + (Math.random() - 0.5) * 2).toFixed(1),
    })
  }
  return data
}

function generateDailyReservationData(): LineChartDataPoint[] {
  const data: LineChartDataPoint[] = []
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  for (let i = 0; i < 7; i++) {
    data.push({
      name: days[i],
      time: days[i],
      value: +((5 + Math.random() * 10)).toFixed(0),
    })
  }
  return data
}

function generateMonthlyReservationData(): LineChartDataPoint[] {
  const data: LineChartDataPoint[] = []
  for (let i = 1; i <= 30; i++) {
    data.push({
      name: `${i}日`,
      time: `${i}日`,
      value: +(3 + Math.random() * 12).toFixed(0),
    })
  }
  return data
}

function generateYearlyUsageData(): LineChartDataPoint[] {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  return months.map((month) => ({
    name: month,
    time: month,
    value: +(100 + Math.random() * 150).toFixed(0),
  }))
}

function generateCategoryUsageData(): BarChartDataPoint[] {
  return [
    { name: '显微镜', value: +(Math.random() * 300 + 400).toFixed(0) },
    { name: '光谱仪', value: +(Math.random() * 200 + 200).toFixed(0) },
    { name: '色谱仪', value: +(Math.random() * 150 + 150).toFixed(0) },
    { name: '测序仪', value: +(Math.random() * 100 + 100).toFixed(0) },
    { name: '离心机', value: +(Math.random() * 80 + 80).toFixed(0) },
    { name: '其他', value: +(Math.random() * 50 + 40).toFixed(0) },
  ]
}

export function useChartData() {
  const getLineChartData = (range: TimeRange = '24h'): LineChartDataPoint[] => {
    switch (range) {
      case '24h':
        return generateHourlyUsageData()
      case '7d':
        return generateDailyReservationData()
      case '30d':
        return generateMonthlyReservationData()
      case '1y':
        return generateYearlyUsageData()
      default:
        return generateHourlyUsageData()
    }
  }

  const getBarChartData = (): BarChartDataPoint[] => {
    return generateCategoryUsageData()
  }

  const getPieChartData = (): PieChartDataPoint[] => {
    return [
      { name: '可用中', value: 60, color: '#22c55e' },
      { name: '使用中', value: 15, color: '#eab308' },
      { name: '维护中', value: 10, color: '#ef4444' },
      { name: '离线', value: 15, color: '#94a3b8' },
    ]
  }

  const formatValue = (value: number, unit: string = ''): string => {
    if (value >= 100000000) {
      return (value / 100000000).toFixed(2) + '亿' + unit
    }
    if (value >= 10000) {
      return (value / 10000).toFixed(2) + '万' + unit
    }
    return value.toFixed(0) + unit
  }

  const instrumentUsageRank = useMemo<BarChartDataPoint[]>(() => [
    { name: '场发射电子显微镜', value: 2560 },
    { name: '光电子能谱仪', value: 1890 },
    { name: '液相色谱仪', value: 3200 },
    { name: '基因测序仪', value: 4500 },
    { name: '透射电子显微镜', value: 1950 },
  ], [])

  const usageTrend = useMemo<LineChartDataPoint[]>(() => generateHourlyUsageData(), [])
  const reservationTrend = useMemo<LineChartDataPoint[]>(() => generateDailyReservationData(), [])
  const categoryUsage = useMemo<BarChartDataPoint[]>(() => generateCategoryUsageData(), [])
  const instrumentStatus = useMemo<PieChartDataPoint[]>(() => getPieChartData(), [])

  return useMemo(
    () => ({
      getLineChartData,
      getBarChartData,
      getPieChartData,
      formatValue,
      instrumentUsageRank,
      usageTrend,
      reservationTrend,
      categoryUsage,
      instrumentStatus,
    }),
    [
      getLineChartData,
      getBarChartData,
      getPieChartData,
      formatValue,
      instrumentUsageRank,
      usageTrend,
      reservationTrend,
      categoryUsage,
      instrumentStatus,
    ]
  )
}
