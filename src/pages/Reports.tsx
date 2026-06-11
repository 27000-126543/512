import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Table, Column } from '@/components/ui/Table'
import { mockReportSummaries } from '@/mock/reports'
import type { ReportSummary } from '@/types/report'
import { FileText, Download, Eye, Calendar } from 'lucide-react'

interface ReportRow extends ReportSummary {
  name: string
  period: string
  status: string
}

export default function Reports() {
  const navigate = useNavigate()

  const columns: Column<ReportRow>[] = [
    {
      key: 'name',
      title: '报告名称',
      render: (_value, record) => (
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary-600" />
          <span className="font-medium text-gray-900">{record.week}</span>
        </div>
      ),
    },
    { key: 'type', title: '报告类型', render: (_v, r) => (r.type === 'weekly' ? '周报' : r.type) },
    { key: 'period', title: '统计周期', render: (_v, r) => r.week },
    {
      key: 'generatedAt',
      title: '生成时间',
      render: (_v, r) => new Date(r.generatedAt).toLocaleString('zh-CN'),
    },
    { key: 'status', title: '状态', render: () => <span className="badge-success">已完成</span> },
    {
      key: 'actions',
      title: '操作',
      render: (_value, record) => (
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/reports/${record.id}`)}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            查看
          </button>
          <button className="text-gray-500 hover:text-gray-700 text-sm font-medium">下载</button>
        </div>
      ),
    },
  ]

  const data: ReportRow[] = mockReportSummaries.map((r) => ({
    ...r,
    name: r.week,
    period: r.week,
    status: 'completed',
  }))

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">运维报告</h1>
          <p className="text-sm text-gray-500 mt-1">周健康诊断报告、同比环比分析</p>
        </div>
        <Button leftIcon={<Calendar className="h-4 w-4" />}>生成新报告</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mockReportSummaries.slice(0, 3).map((report, idx) => (
          <Card key={report.id} hoverable onClick={() => navigate(`/reports/${report.id}`)}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div
                  className={`h-12 w-12 rounded-xl ${
                    idx === 1 ? 'gradient-secondary' : 'gradient-primary'
                  } flex items-center justify-center`}
                >
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/reports/${report.id}`)
                    }}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Eye className="h-4 w-4 text-gray-500" />
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Download className="h-4 w-4 text-gray-500" />
                  </button>
                </div>
              </div>
              <h3 className="mt-4 font-semibold text-gray-900">{report.week}</h3>
              <p className="text-sm text-gray-500 mt-1">
                总发电量：{report.totalGeneration?.toFixed(2)} MWh
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="badge-success">已完成</span>
                <span className="text-xs text-gray-400">
                  {new Date(report.generatedAt).toLocaleDateString('zh-CN')}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>历史报告</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table<ReportRow>
            columns={columns}
            data={data}
            rowKey="id"
            onRowClick={(record) => navigate(`/reports/${record.id}`)}
          />
        </CardContent>
      </Card>
    </div>
  )
}
