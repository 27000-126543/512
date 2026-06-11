// @ts-nocheck
import StatCard from '@/components/common/StatCard'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { LineChart, type LineChartSeries } from '@/components/charts'
import { Table, Column } from '@/components/ui/Table'
import { Activity, Thermometer, Sun, Zap } from 'lucide-react'
import { useChartData } from '@/hooks/useChartData'
import { mockPlants } from '@/mock/plants'

interface StringRow {
  key: string
  name: string
  plant: string
  power: string
  efficiency: string
  temperature: string
  status: 'normal' | 'warning'
}

const powerSeries: LineChartSeries[] = [{ key: 'value', name: '功率(MW)', color: '#0F766E' }]
const tempSeries: LineChartSeries[] = [{ key: 'value', name: '温度(℃)', color: '#F59E0B' }]
const irradianceSeries: LineChartSeries[] = [{ key: 'value', name: '辐照度(W/m²)', color: '#3B82F6' }]

export default function Monitor() {
  const { realtimePower, temperatureTrend, irradianceTrend } = useChartData()

  const columns: Column<StringRow>[] = [
    { key: 'name', title: '组串名称', render: (_v, r) => r.name },
    { key: 'plant', title: '所属电站', render: (_v, r) => r.plant },
    { key: 'power', title: '当前功率(kW)', render: (_v, r) => r.power },
    { key: 'efficiency', title: '发电效率(%)', render: (_v, r) => r.efficiency },
    { key: 'temperature', title: '组件温度(℃)', render: (_v, r) => r.temperature },
    {
      key: 'status',
      title: '状态',
      render: (_v, r) =>
        r.status === 'normal' ? (
          <span className="badge-success">正常</span>
        ) : (
          <span className="badge-warning">异常</span>
        ),
    },
  ]

  const data: StringRow[] = mockPlants.slice(0, 5).flatMap((plant, idx) => [
    {
      key: `${plant.id}-1`,
      name: `${plant.name} #A${idx + 1}`,
      plant: plant.name,
      power: (Math.random() * 500 + 300).toFixed(1),
      efficiency: (Math.random() * 15 + 78).toFixed(2),
      temperature: (Math.random() * 20 + 35).toFixed(1),
      status: Math.random() > 0.2 ? 'normal' : 'warning',
    },
    {
      key: `${plant.id}-2`,
      name: `${plant.name} #B${idx + 1}`,
      plant: plant.name,
      power: (Math.random() * 500 + 300).toFixed(1),
      efficiency: (Math.random() * 15 + 78).toFixed(2),
      temperature: (Math.random() * 20 + 35).toFixed(1),
      status: 'normal',
    },
  ])

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">实时监控</h1>
        <p className="text-sm text-gray-500 mt-1">逆变器功率、组件温度、辐照度实时数据</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="实时发电功率"
          value="892.4"
          unit="MW"
          icon={Zap}
          gradient="teal"
          trend={3.2}
        />
        <StatCard
          title="平均发电效率"
          value="82.3"
          unit="%"
          icon={Activity}
          gradient="blue"
          trend={0.8}
        />
        <StatCard
          title="平均组件温度"
          value="41.5"
          unit="℃"
          icon={Thermometer}
          gradient="amber"
          trend={-2.1}
        />
        <StatCard
          title="当前辐照度"
          value="785"
          unit="W/m²"
          icon={Sun}
          gradient="green"
          trend={1.5}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>实时发电功率</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <LineChart data={realtimePower} series={powerSeries} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>组件温度趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <LineChart data={temperatureTrend} series={tempSeries} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>辐照度趋势</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <LineChart data={irradianceTrend} series={irradianceSeries} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>组串监控</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table<StringRow> columns={columns} data={data} rowKey="key" />
        </CardContent>
      </Card>
    </div>
  )
}
