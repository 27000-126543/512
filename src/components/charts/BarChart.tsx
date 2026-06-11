import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { cn } from '@/lib/utils'

export interface BarChartDataPoint {
  name: string
  [key: string]: string | number
}

export interface BarChartSeries {
  key: string
  color?: string
  name?: string
}

interface BarChartProps {
  data: BarChartDataPoint[]
  series: BarChartSeries[]
  xAxisKey?: string
  height?: number
  showLegend?: boolean
  showGrid?: boolean
  horizontal?: boolean
  className?: string
}

const DEFAULT_COLORS = ['#0F766E', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6']

export default function BarChart({
  data,
  series,
  xAxisKey = 'name',
  height = 300,
  showLegend = true,
  showGrid = true,
  horizontal = false,
  className,
}: BarChartProps) {
  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart
          data={data}
          layout={horizontal ? 'vertical' : undefined}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />}
          {!horizontal ? (
            <>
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
            </>
          ) : (
            <>
              <XAxis
                type="number"
                stroke="#94A3B8"
                tick={{ fill: '#64748B', fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: '#E2E8F0' }}
              />
              <YAxis
                type="category"
                dataKey={xAxisKey}
                stroke="#94A3B8"
                tick={{ fill: '#64748B', fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                width={80}
              />
            </>
          )}
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              fontSize: '12px',
            }}
            labelStyle={{ color: '#1E293B', fontWeight: 600, marginBottom: '4px' }}
            cursor={{ fill: 'rgba(15, 118, 110, 0.05)' }}
          />
          {showLegend && (
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }}
            />
          )}
          {series.map((s, index) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.name || s.key}
              fill={s.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
              radius={[4, 4, 0, 0]}
            >
              {data.map((_, i) => (
                <Cell
                  key={`cell-${i}`}
                  fill={s.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                />
              ))}
            </Bar>
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  )
}
