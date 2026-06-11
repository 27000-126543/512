// @ts-nocheck
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { LineChart, PieChart, type LineChartSeries } from '@/components/charts'
import { getReportById, mockReportSummaries } from '@/mock/reports'
import { useChartData } from '@/hooks/useChartData'
import { ArrowLeft, Download, Calendar, TrendingUp, TrendingDown } from 'lucide-react'

const attenuationSeries: LineChartSeries[] = [{ key: 'value', name: '衰减率(%)', color: '#0F766E' }]

export default function ReportDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { attenuationTrend, faultDistribution } = useChartData()

  const reportSummary = mockReportSummaries.find((r) => r.id === id)
  const report = id ? getReportById(id) : undefined

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate('/reports')}
          >
            返回
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {report?.period || reportSummary?.week || '报告详情'}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {report?.week || reportSummary?.week}
              </span>
            </p>
          </div>
        </div>
        <Button variant="outline" leftIcon={<Download className="h-4 w-4" />}>
          下载报告
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">月累计发电量</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {report?.totalGeneration?.toFixed(2) ||
                reportSummary?.totalGeneration?.toFixed(2) ||
                '0'}{' '}
              MWh
            </p>
            <div className="flex items-center gap-1 mt-2 text-success-600 text-sm">
              <TrendingUp className="h-4 w-4" />
              同比 +{(report?.yoy ?? 5.8).toFixed(1)}%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">平均性能比</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {report?.averagePR?.toFixed(3) || '0.823'}
            </p>
            <div className="flex items-center gap-1 mt-2 text-success-600 text-sm">
              <TrendingUp className="h-4 w-4" />
              环比 +{(report?.mom ?? 0.012).toFixed(3)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">故障次数</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {report?.faultDistribution?.reduce((sum, f) => sum + f.count, 0) || 23} 次
            </p>
            <div className="flex items-center gap-1 mt-2 text-danger-600 text-sm">
              <TrendingUp className="h-4 w-4" />
              同比 +5 次
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">平均衰减率</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">0.85%</p>
            <div className="flex items-center gap-1 mt-2 text-success-600 text-sm">
              <TrendingDown className="h-4 w-4" />
              环比 -0.03%
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>衰减趋势分析</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <LineChart data={attenuationTrend} series={attenuationSeries} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>故障类型分布</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <PieChart data={faultDistribution} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>优化建议</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {(
              report?.recommendations || [
                '建议优先完成甘肃、新疆区域高优先级组件清洗任务，预计可恢复发电量3%-5%',
                '江苏苏州电站3台逆变器故障，建议加快备件采购和更换进度',
                '进入夏季高温期，建议加强逆变器散热检查，防止过热降额',
              ]
            ).map((rec, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 p-4 rounded-lg ${
                  idx === 0 ? 'bg-primary-50' : idx === 1 ? 'bg-secondary-50' : 'bg-success-50'
                }`}
              >
                <div
                  className={`h-8 w-8 rounded-lg flex items-center justify-center text-white font-bold text-sm ${
                    idx === 0 ? 'bg-primary-600' : idx === 1 ? 'bg-secondary-600' : 'bg-success-600'
                  }`}
                >
                  {idx + 1}
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {idx === 0 ? '组件清洗建议' : idx === 1 ? '逆变器检修建议' : '储能调度优化'}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">{rec}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
