import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { cn } from '@/lib/utils'

export interface LineChartDataPoint {
  name: string
  [key: string]: string | number
}

export interface LineChartSeries {
  key: string
  color?: string
  name?: string
  strokeWidth?: number
}

interface LineChartProps {
  data: LineChartDataPoint[]
  series: LineChartSeries[]
  xAxisKey?: string
  height?: number
  showLegend?: boolean
  showGrid?: boolean
  className?: string
}

const DEFAULT_COLORS = ['#0F766E', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6']

export default function LineChart({
  data,
  series,
  xAxisKey = 'name',
  height = 300,
  showLegend = true,
  showGrid = true,
  className,
}: LineChartProps) {
  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />}
          <XAxis
            dataKey={xAxisKey}
            stroke="#94A3B8"
            tick={{ fill: '#64748B', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: '#E2E8F0' }}
          />
          <YAxis
            stroke="#94A3B8"
            tick={{ fill: '#64748B', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              fontSize: '12px',
            }}
            labelStyle={{ color: '#1E293B', fontWeight: 600, marginBottom: '4px' }}
          />
          {showLegend && (
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }}
            />
          )}
          {series.map((s, index) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name || s.key}
              stroke={s.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
              strokeWidth={s.strokeWidth || 2}
              dot={{ r: 3, strokeWidth: 2 }}
              activeDot={{ r: 5 }}
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  )
}
