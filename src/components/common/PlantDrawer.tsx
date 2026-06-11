import { useEffect } from 'react'
import { X, MapPin, Zap, Thermometer, Sun } from 'lucide-react'
import { LineChart, HeatMap } from '@/components/charts'
import type { LineChartDataPoint, LineChartSeries, HeatMapCell } from '@/components/charts'
import { cn } from '@/lib/utils'

interface StringStatus {
  id: string
  name: string
  power: number
  efficiency: number
  status: 'normal' | 'warning' | 'error'
}

interface PlantDrawerProps {
  open: boolean
  onClose: () => void
  plantName: string
  province?: string
  capacity?: number
  efficiency?: number
  temperature?: number
  irradiance?: number
  powerData?: LineChartDataPoint[]
  powerSeries?: LineChartSeries[]
  temperatureData?: HeatMapCell[]
  xLabels?: string[]
  yLabels?: string[]
  strings?: StringStatus[]
  className?: string
}

const statusConfig = {
  normal: { label: '正常', className: 'bg-emerald-100 text-emerald-700' },
  warning: { label: '警告', className: 'bg-amber-100 text-amber-700' },
  error: { label: '故障', className: 'bg-red-100 text-red-700' },
}

export default function PlantDrawer({
  open,
  onClose,
  plantName,
  province,
  capacity,
  efficiency,
  temperature,
  irradiance,
  powerData,
  powerSeries,
  temperatureData,
  xLabels,
  yLabels,
  strings,
  className,
}: PlantDrawerProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const defaultPowerData: LineChartDataPoint[] = powerData || [
    { name: '06:00', power: 0.5, rated: 5 },
    { name: '08:00', power: 2.1, rated: 5 },
    { name: '10:00', power: 4.3, rated: 5 },
    { name: '12:00', power: 4.8, rated: 5 },
    { name: '14:00', power: 4.5, rated: 5 },
    { name: '16:00', power: 3.2, rated: 5 },
    { name: '18:00', power: 1.1, rated: 5 },
  ]

  const defaultPowerSeries: LineChartSeries[] = powerSeries || [
    { key: 'power', name: '实际功率 (MW)', color: '#0F766E' },
    { key: 'rated', name: '额定功率 (MW)', color: '#94A3B8', strokeWidth: 1 },
  ]

  const defaultTemperatureData: HeatMapCell[] = temperatureData || [
    { x: 0, y: 0, value: 42.5 }, { x: 1, y: 0, value: 43.2 }, { x: 2, y: 0, value: 41.8 }, { x: 3, y: 0, value: 40.5 },
    { x: 0, y: 1, value: 44.1 }, { x: 1, y: 1, value: 45.3 }, { x: 2, y: 1, value: 43.9 }, { x: 3, y: 1, value: 42.1 },
    { x: 0, y: 2, value: 45.8 }, { x: 1, y: 2, value: 46.5 }, { x: 2, y: 2, value: 44.7 }, { x: 3, y: 2, value: 43.2 },
    { x: 0, y: 3, value: 43.5 }, { x: 1, y: 3, value: 44.2 }, { x: 2, y: 3, value: 42.8 }, { x: 3, y: 3, value: 41.5 },
  ]

  const defaultStrings: StringStatus[] = strings || [
    { id: '1', name: 'A-01组串', power: 320.5, efficiency: 0.82, status: 'normal' },
    { id: '2', name: 'A-02组串', power: 315.2, efficiency: 0.80, status: 'normal' },
    { id: '3', name: 'B-01组串', power: 285.6, efficiency: 0.73, status: 'warning' },
    { id: '4', name: 'B-02组串', power: 0, efficiency: 0, status: 'error' },
    { id: '5', name: 'C-01组串', power: 322.1, efficiency: 0.83, status: 'normal' },
  ]

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-40 bg-slate-900/50 transition-opacity duration-300',
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={onClose}
      />
      <div
        className={cn(
          'fixed right-0 top-0 z-50 h-full w-full max-w-xl bg-white shadow-2xl transition-transform duration-300',
          open ? 'translate-x-0' : 'translate-x-full',
          className
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">{plantName}</h2>
              {province && (
                <div className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                  <MapPin className="h-4 w-4" />
                  {province}
                </div>
              )}
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-teal-50 p-3">
                <div className="flex items-center gap-1.5 text-xs text-teal-600">
                  <Zap className="h-3.5 w-3.5" />
                  装机容量
                </div>
                <div className="mt-1 text-lg font-bold text-teal-700">
                  {capacity ? capacity.toFixed(1) : '50.0'}
                  <span className="text-xs font-normal ml-0.5">MW</span>
                </div>
              </div>
              <div className="rounded-lg bg-amber-50 p-3">
                <div className="flex items-center gap-1.5 text-xs text-amber-600">
                  <Sun className="h-3.5 w-3.5" />
                  发电效率
                </div>
                <div className="mt-1 text-lg font-bold text-amber-700">
                  {efficiency ? (efficiency * 100).toFixed(1) : '78.5'}
                  <span className="text-xs font-normal ml-0.5">%</span>
                </div>
              </div>
              <div className="rounded-lg bg-orange-50 p-3">
                <div className="flex items-center gap-1.5 text-xs text-orange-600">
                  <Thermometer className="h-3.5 w-3.5" />
                  组件温度
                </div>
                <div className="mt-1 text-lg font-bold text-orange-700">
                  {temperature ? temperature.toFixed(1) : '44.2'}
                  <span className="text-xs font-normal ml-0.5">℃</span>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">组串功率曲线</h3>
                {irradiance && (
                  <span className="text-xs text-slate-500">辐照度: {irradiance} W/m²</span>
                )}
              </div>
              <LineChart
                data={defaultPowerData}
                series={defaultPowerSeries}
                height={200}
                showLegend={false}
              />
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-slate-900">组件温度分布</h3>
              <HeatMap
                data={defaultTemperatureData}
                xLabels={xLabels || ['列1', '列2', '列3', '列4']}
                yLabels={yLabels || ['行1', '行2', '行3', '行4']}
                height={200}
              />
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-slate-900">组串列表</h3>
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-2.5 text-left text-xs font-medium text-slate-500">组串</th>
                      <th className="px-4 py-2.5 text-right text-xs font-medium text-slate-500">功率 (W)</th>
                      <th className="px-4 py-2.5 text-right text-xs font-medium text-slate-500">效率</th>
                      <th className="px-4 py-2.5 text-center text-xs font-medium text-slate-500">状态</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {defaultStrings.map((str) => (
                      <tr key={str.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-900">{str.name}</td>
                        <td className="px-4 py-3 text-right text-slate-700">{str.power.toFixed(1)}</td>
                        <td className="px-4 py-3 text-right text-slate-700">
                          {(str.efficiency * 100).toFixed(1)}%
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5 text-xs font-medium',
                              statusConfig[str.status].className
                            )}
                          >
                            {statusConfig[str.status].label}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
