import { useState } from 'react'
import { cn } from '@/lib/utils'

export interface ProvinceEfficiency {
  code: string
  name: string
  efficiency: number
  plantCount?: number
}

interface ChinaMapProps {
  data: ProvinceEfficiency[]
  selectedProvince?: string
  onProvinceClick?: (code: string) => void
  className?: string
}

const PROVINCE_GRID = [
  { code: 'xinjiang', name: '新疆', row: 1, col: 1, rowSpan: 2, colSpan: 3 },
  { code: 'xizang', name: '西藏', row: 3, col: 1, rowSpan: 2, colSpan: 2 },
  { code: 'qinghai', name: '青海', row: 2, col: 3, rowSpan: 1, colSpan: 1 },
  { code: 'gansu', name: '甘肃', row: 2, col: 4, rowSpan: 1, colSpan: 2 },
  { code: 'neimenggu', name: '内蒙古', row: 1, col: 4, rowSpan: 1, colSpan: 3 },
  { code: 'ningxia', name: '宁夏', row: 2, col: 6, rowSpan: 1, colSpan: 1 },
  { code: 'shaanxi', name: '陕西', row: 3, col: 4, rowSpan: 1, colSpan: 1 },
  { code: 'shanxi', name: '山西', row: 2, col: 7, rowSpan: 1, colSpan: 1 },
  { code: 'hebei', name: '河北', row: 2, col: 8, rowSpan: 1, colSpan: 1 },
  { code: 'beijing', name: '北京', row: 2, col: 9, rowSpan: 1, colSpan: 1 },
  { code: 'tianjin', name: '天津', row: 3, col: 9, rowSpan: 1, colSpan: 1 },
  { code: 'liaoning', name: '辽宁', row: 1, col: 8, rowSpan: 1, colSpan: 2 },
  { code: 'jilin', name: '吉林', row: 1, col: 10, rowSpan: 1, colSpan: 1 },
  { code: 'heilongjiang', name: '黑龙江', row: 1, col: 11, rowSpan: 1, colSpan: 1 },
  { code: 'shandong', name: '山东', row: 3, col: 8, rowSpan: 1, colSpan: 2 },
  { code: 'henan', name: '河南', row: 3, col: 6, rowSpan: 1, colSpan: 2 },
  { code: 'jiangsu', name: '江苏', row: 4, col: 8, rowSpan: 1, colSpan: 1 },
  { code: 'shanghai', name: '上海', row: 4, col: 9, rowSpan: 1, colSpan: 1 },
  { code: 'anhui', name: '安徽', row: 4, col: 7, rowSpan: 1, colSpan: 1 },
  { code: 'hubei', name: '湖北', row: 4, col: 5, rowSpan: 1, colSpan: 2 },
  { code: 'sichuan', name: '四川', row: 4, col: 3, rowSpan: 1, colSpan: 2 },
  { code: 'chongqing', name: '重庆', row: 4, col: 4, rowSpan: 1, colSpan: 1 },
  { code: 'guizhou', name: '贵州', row: 5, col: 4, rowSpan: 1, colSpan: 1 },
  { code: 'hunan', name: '湖南', row: 5, col: 6, rowSpan: 1, colSpan: 1 },
  { code: 'jiangxi', name: '江西', row: 5, col: 7, rowSpan: 1, colSpan: 1 },
  { code: 'zhejiang', name: '浙江', row: 5, col: 8, rowSpan: 1, colSpan: 1 },
  { code: 'fujian', name: '福建', row: 5, col: 9, rowSpan: 1, colSpan: 1 },
  { code: 'yunnan', name: '云南', row: 5, col: 3, rowSpan: 1, colSpan: 1 },
  { code: 'guangxi', name: '广西', row: 6, col: 4, rowSpan: 1, colSpan: 1 },
  { code: 'guangdong', name: '广东', row: 6, col: 6, rowSpan: 1, colSpan: 2 },
  { code: 'hainan', name: '海南', row: 7, col: 6, rowSpan: 1, colSpan: 1 },
]

const getEfficiencyColor = (efficiency: number) => {
  if (efficiency >= 0.85) return 'bg-teal-700'
  if (efficiency >= 0.75) return 'bg-teal-600'
  if (efficiency >= 0.65) return 'bg-teal-500'
  if (efficiency >= 0.55) return 'bg-teal-400'
  if (efficiency >= 0.45) return 'bg-teal-300'
  return 'bg-teal-200'
}

const getTextColor = (efficiency: number) => {
  return efficiency >= 0.65 ? 'text-white' : 'text-teal-900'
}

export default function ChinaMap({
  data,
  selectedProvince,
  onProvinceClick,
  className,
}: ChinaMapProps) {
  const [hoveredProvince, setHoveredProvince] = useState<ProvinceEfficiency | null>(null)

  const efficiencyMap = new Map<string, ProvinceEfficiency>()
  data.forEach((item) => {
    efficiencyMap.set(item.code, item)
  })

  const minEfficiency = Math.min(...data.map((d) => d.efficiency))
  const maxEfficiency = Math.max(...data.map((d) => d.efficiency))

  return (
    <div className={cn('relative w-full', className)}>
      <div className="grid grid-cols-12 gap-1" style={{ gridTemplateRows: 'repeat(7, 1fr)' }}>
        {PROVINCE_GRID.map((province) => {
          const efficiencyData = efficiencyMap.get(province.code)
          const efficiency = efficiencyData?.efficiency ?? 0
          const isSelected = selectedProvince === province.code
          const isHovered = hoveredProvince?.code === province.code

          return (
            <div
              key={province.code}
              style={{
                gridRow: `${province.row} / span ${province.rowSpan}`,
                gridColumn: `${province.col} / span ${province.colSpan}`,
              }}
              className={cn(
                'relative flex cursor-pointer items-center justify-center rounded-md p-1 text-xs font-medium transition-all duration-200',
                getEfficiencyColor(efficiency),
                getTextColor(efficiency),
                isSelected && 'ring-2 ring-amber-500 ring-offset-2',
                !isSelected && 'hover:scale-105 hover:z-10 hover:shadow-md',
                isHovered && 'shadow-lg z-20'
              )}
              onClick={() => onProvinceClick?.(province.code)}
              onMouseEnter={() => efficiencyData && setHoveredProvince(efficiencyData)}
              onMouseLeave={() => setHoveredProvince(null)}
            >
              <span className="text-center leading-tight">{province.name}</span>
            </div>
          )
        })}
      </div>

      {hoveredProvince && (
        <div className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="rounded-lg bg-slate-900 px-4 py-3 text-white shadow-xl">
            <div className="text-sm font-semibold">{hoveredProvince.name}</div>
            <div className="mt-1 text-xs text-slate-300">
              发电效率: <span className="font-semibold text-teal-300">
                {(hoveredProvince.efficiency * 100).toFixed(2)}%
              </span>
            </div>
            {hoveredProvince.plantCount !== undefined && (
              <div className="text-xs text-slate-300">
                电站数量: <span className="font-semibold">{hoveredProvince.plantCount}</span>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center justify-end gap-6">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">发电效率</span>
          <div className="flex items-center gap-0.5">
            {['bg-teal-200', 'bg-teal-300', 'bg-teal-400', 'bg-teal-500', 'bg-teal-600', 'bg-teal-700'].map(
              (color, i) => (
                <div key={i} className={cn('w-8 h-4', color)} />
              )
            )}
          </div>
          <div className="flex justify-between w-32 text-xs text-slate-500">
            <span>{(minEfficiency * 100).toFixed(0)}%</span>
            <span>{(maxEfficiency * 100).toFixed(0)}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
