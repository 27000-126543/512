// @ts-nocheck
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import FileUpload from '@/components/common/FileUpload'
import { LineChart, type LineChartSeries } from '@/components/charts'
import { Button } from '@/components/ui/Button'
import { useChartData } from '@/hooks/useChartData'
import { CloudSun, Battery, TrendingUp, Download, Upload } from 'lucide-react'

const predictionSeries: LineChartSeries[] = [{ key: 'value', name: '预测功率(MW)', color: '#0F766E' }]
const storageSeries: LineChartSeries[] = [{ key: 'value', name: '储能功率(MW)', color: '#F59E0B' }]

export default function Prediction() {
  const { predictionData, storageStrategy } = useChartData()

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">发电预测</h1>
        <p className="text-sm text-gray-500 mt-1">72小时发电量预测与储能充放电策略</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CloudSun className="h-5 w-5 text-teal-600" />
              气象预报数据上传
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FileUpload accept=".xlsx,.xls" />
            <Button className="mt-4 w-full" leftIcon={<Upload className="h-4 w-4" />}>
              上传气象预报
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-amber-500" />
              电网调度计划上传
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FileUpload accept=".xlsx,.xls" />
            <Button className="mt-4 w-full" variant="secondary" leftIcon={<Upload className="h-4 w-4" />}>
              上传调度计划
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-teal-600" />
            未来72小时发电量预测
          </CardTitle>
          <Button variant="outline" size="sm" leftIcon={<Download className="h-4 w-4" />}>
            导出预测报告
          </Button>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <LineChart data={predictionData} series={predictionSeries} />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Battery className="h-5 w-5 text-amber-500" />
              储能充放电策略
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <LineChart data={storageStrategy} series={storageSeries} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>收益对比分析</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                <span className="text-slate-600">无储能策略预期收益</span>
                <span className="text-xl font-semibold text-slate-900">¥128,450</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-teal-50 rounded-lg">
                <span className="text-teal-700 font-medium">推荐策略预期收益</span>
                <span className="text-xl font-semibold text-teal-700">¥145,820</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-lg">
                <span className="text-emerald-700 font-medium">预期增益</span>
                <span className="text-xl font-semibold text-emerald-600">+ ¥17,370 (+13.5%)</span>
              </div>
              <Button className="w-full" size="lg">
                应用推荐策略
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
