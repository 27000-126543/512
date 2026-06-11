import { useState } from 'react'
import { cn } from '@/lib/utils'

export interface HeatMapCell {
  x: number
  y: number
  value: number
  label?: string
}

interface HeatMapProps {
  data: HeatMapCell[]
  xLabels: string[]
  yLabels: string[]
  height?: number
  minValue?: number
  maxValue?: number
  className?: string
}

const getHeatColor = (value: number, min: number, max: number) => {
  const normalized = max === min ? 0.5 : (value - min) / (max - min)
  if (normalized < 0.25) return '#CCFBF1'
  if (normalized < 0.5) return '#5EEAD4'
  if (normalized < 0.75) return '#14B8A6'
  return '#0F766E'
}

export default function HeatMap({
  data,
  xLabels,
  yLabels,
  height = 300,
  minValue,
  maxValue,
  className,
}: HeatMapProps) {
  const [hoveredCell, setHoveredCell] = useState<HeatMapCell | null>(null)

  const dataMap = new Map<string, HeatMapCell>()
  data.forEach((cell) => {
    dataMap.set(`${cell.x}-${cell.y}`, cell)
  })

  const min = minValue ?? Math.min(...data.map((d) => d.value))
  const max = maxValue ?? Math.max(...data.map((d) => d.value))

  const cellWidth = 100 / xLabels.length
  const cellHeight = 100 / yLabels.length

  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <div className="relative h-full w-full">
        <div className="absolute inset-0 flex">
          <div className="flex flex-col justify-around pr-2 text-xs text-slate-500">
            {yLabels.map((label, i) => (
              <div key={i} className="h-8 flex items-center justify-end">
                {label}
              </div>
            ))}
          </div>
          <div className="flex-1 flex flex-col">
            <div className="flex justify-around pb-2 text-xs text-slate-500">
              {xLabels.map((label, i) => (
                <div key={i}>{label}</div>
              ))}
            </div>
            <div className="relative flex-1">
              {yLabels.map((_, yIndex) =>
                xLabels.map((_, xIndex) => {
                  const cell = dataMap.get(`${xIndex}-${yIndex}`)
                  const value = cell?.value ?? 0
                  const isHovered = hoveredCell === cell

                  return (
                    <div
                      key={`${xIndex}-${yIndex}`}
                      className={cn(
                        'absolute cursor-pointer transition-all duration-200 rounded-sm',
                        isHovered && 'ring-2 ring-amber-500 z-10 scale-105'
                      )}
                      style={{
                        left: `${xIndex * cellWidth}%`,
                        top: `${yIndex * cellHeight}%`,
                        width: `${cellWidth}%`,
                        height: `${cellHeight}%`,
                        padding: '2px',
                      }}
                      onMouseEnter={() => cell && setHoveredCell(cell)}
                      onMouseLeave={() => setHoveredCell(null)}
                    >
                      <div
                        className="h-full w-full rounded-sm flex items-center justify-center text-[10px] font-medium"
                        style={{
                          backgroundColor: getHeatColor(value, min, max),
                          color: value > (max - min) * 0.6 + min ? '#FFFFFF' : '#0F766E',
                        }}
                      >
                        {value.toFixed(1)}
                      </div>
                    </div>
                  )
                })
              )}
              {hoveredCell && (
                <div
                  className="absolute z-20 px-3 py-2 bg-slate-900 text-white text-xs rounded-lg shadow-xl pointer-events-none"
                  style={{
                    left: `${hoveredCell.x * cellWidth + cellWidth / 2}%`,
                    top: `${hoveredCell.y * cellHeight - 8}%`,
                    transform: 'translate(-50%, -100%)',
                  }}
                >
                  <div className="font-semibold">
                    {hoveredCell.label ||
                      `${xLabels[hoveredCell.x]} - ${yLabels[hoveredCell.y]}`}
                  </div>
                  <div className="text-slate-300">
                    温度: {hoveredCell.value.toFixed(1)}℃
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900" />
                </div>
              )}
            </div>
            <div className="flex items-center justify-end gap-2 pt-4">
              <span className="text-xs text-slate-500">{min.toFixed(1)}℃</span>
              <div className="flex">
                {['#CCFBF1', '#5EEAD4', '#14B8A6', '#0F766E'].map((color, i) => (
                  <div
                    key={i}
                    className="w-6 h-3"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <span className="text-xs text-slate-500">{max.toFixed(1)}℃</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
