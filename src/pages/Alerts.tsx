import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, AlertCircle, Clock, MapPin, FileText, Check, X as XIcon } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { AlertCard, ApprovalTimeline, type ApprovalNode } from '@/components/common'
import { LineChart, type LineChartDataPoint, type LineChartSeries } from '@/components/charts'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { useAlertStore, ROLE_STEP_MAP } from '@/store/useAlertStore'
import { useAuthStore } from '@/store/useAuthStore'
import type { Alert, AlertLevel, AlertStatus, UserRole } from '@/types'
import { ALERT_LEVEL_LABELS, ALERT_STATUS_LABELS, ALERT_TYPE_LABELS, ROLE_LABELS } from '@/types'
import { cn } from '@/lib/utils'

const formatDate = (isoString?: string) => {
  if (!isoString) return '-'
  const date = new Date(isoString)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const getCountdown = (createdAt: string, level: AlertLevel) => {
  const deadlineHours = level === 2 ? 2 : 4
  const created = new Date(createdAt).getTime()
  const now = Date.now()
  const diff = deadlineHours * 3600 * 1000 - (now - created)
  return Math.max(0, Math.floor(diff / 1000))
}

const levelBadgeConfig: Record<AlertLevel, { label: string; className: string }> = {
  1: { label: '一级预警', className: 'bg-orange-100 text-orange-700 border-orange-200' },
  2: { label: '二级预警', className: 'bg-red-100 text-red-700 border-red-200' },
}

const statusBadgeConfig: Record<AlertStatus, { label: string; className: string }> = {
  pending: { label: '待处理', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  processing: { label: '处理中', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  approved: { label: '已批准', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  rejected: { label: '已驳回', className: 'bg-slate-100 text-slate-600 border-slate-200' },
  resolved: { label: '已解决', className: 'bg-teal-100 text-teal-700 border-teal-200' },
}

export default function Alerts() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const getRoleLabel = useAuthStore((s) => s.getRoleLabel)

  const {
    alerts,
    loading,
    selectedLevel,
    selectedStatus,
    fetchAlerts,
    approveAlert,
    rejectAlert,
    setSelectedLevel,
    setSelectedStatus,
    getFilteredAlerts,
    getPendingCount,
  } = useAlertStore()

  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [comment, setComment] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    fetchAlerts()
  }, [fetchAlerts])

  const filteredAlerts = useMemo(() => getFilteredAlerts(), [alerts, selectedLevel, selectedStatus, getFilteredAlerts])

  const levelOptions = [
    { value: 'all', label: '全部预警' },
    { value: '1', label: '一级预警' },
    { value: '2', label: '二级预警' },
  ]

  const statusOptions = [
    { value: 'all', label: '全部状态' },
    { value: 'pending', label: '待处理' },
    { value: 'processing', label: '处理中' },
    { value: 'approved', label: '已批准' },
    { value: 'resolved', label: '已解决' },
    { value: 'rejected', label: '已驳回' },
  ]

  const canApprove = useMemo(() => {
    if (!selectedAlert || !user) return false
    if (selectedAlert.status === 'rejected' || selectedAlert.status === 'resolved' || selectedAlert.status === 'approved') return false

    const userStep = ROLE_STEP_MAP[user.role]
    if (userStep === undefined) return false

    const currentApproval = selectedAlert.approvals[selectedAlert.currentStep]
    if (!currentApproval) return false

    const approvalRole = currentApproval.role
    const approvalRoleStep = ROLE_STEP_MAP[approvalRole]

    return approvalRoleStep === userStep && !currentApproval.approved
  }, [selectedAlert, user])

  const handleAlertClick = (alert: Alert) => {
    setSelectedAlert(alert)
    setModalOpen(true)
    setComment('')
  }

  const handleApprove = async () => {
    if (!selectedAlert || !user) return
    const step = ROLE_STEP_MAP[user.role]
    if (step === undefined) return

    setActionLoading(true)
    try {
      await approveAlert(selectedAlert.id, {
        step,
        approved: true,
        comment: comment || '同意',
      })
      const updated = alerts.find((a) => a.id === selectedAlert.id)
      if (updated) setSelectedAlert(updated)
      setModalOpen(false)
    } finally {
      setActionLoading(false)
    }
  }

  const handleReject = async () => {
    if (!selectedAlert || !user) return
    const step = ROLE_STEP_MAP[user.role]
    if (step === undefined) return

    if (!comment.trim()) {
      alert('请填写驳回原因')
      return
    }

    setActionLoading(true)
    try {
      await rejectAlert(selectedAlert.id, {
        step,
        approved: false,
        comment,
      })
      const updated = alerts.find((a) => a.id === selectedAlert.id)
      if (updated) setSelectedAlert(updated)
      setModalOpen(false)
    } finally {
      setActionLoading(false)
    }
  }

  const buildApprovalNodes = (alert: Alert): ApprovalNode[] => {
    return alert.approvals.map((approval) => {
      let status: ApprovalNode['status'] = 'pending'
      if (approval.approved === true) status = 'completed'
      else if (approval.approved === false) status = 'rejected'
      else if (alert.currentStep === approval.step) status = 'current'

      return {
        id: `step-${approval.step}`,
        title: ['确认预警', '复核审批', '最终批准'][approval.step] || '审批',
        role: ROLE_LABELS[approval.role as UserRole] || approval.role,
        status,
        operator: approval.userName,
        time: approval.approvedAt ? formatDate(approval.approvedAt) : undefined,
        comment: approval.comment,
      }
    })
  }

  const generateHistoryData = (alert: Alert): LineChartDataPoint[] => {
    const data: LineChartDataPoint[] = []
    const now = new Date()
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now)
      date.setDate(date.getDate() - i)
      const base = alert.triggerValue * 100
      const variation = (Math.random() - 0.3) * 10
      data.push({
        name: `${date.getMonth() + 1}/${date.getDate()}`,
        value: +(base + variation).toFixed(1),
        threshold: alert.threshold * 100,
      })
    }
    return data
  }

  const chartSeries: LineChartSeries[] = [
    { key: 'value', name: '实际值 (%)', color: '#0F766E' },
    { key: 'threshold', name: '阈值 (%)', color: '#F59E0B', strokeWidth: 1 },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <Layout
      user={user ? {
        name: user.name,
        role: getRoleLabel(),
        avatar: user.avatar,
      } : undefined}
      onLogout={handleLogout}
      notificationCount={getPendingCount()}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">预警管理</h1>
          <p className="mt-1 text-sm text-slate-500">处理和审批光伏电站预警信息</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="w-full sm:w-48">
            <Select
              options={levelOptions}
              value={String(selectedLevel)}
              onChange={(v) => setSelectedLevel(v === 'all' ? 'all' : (Number(v) as AlertLevel))}
              placeholder="预警级别"
            />
          </div>
          <div className="w-full sm:w-48">
            <Select
              options={statusOptions}
              value={selectedStatus}
              onChange={(v) => setSelectedStatus(v as AlertStatus | 'all')}
              placeholder="处理状态"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl bg-slate-100 animate-pulse h-32" />
            ))
          ) : filteredAlerts.length === 0 ? (
            <div className="col-span-full py-16 text-center text-slate-400">
              <AlertCircle className="mx-auto h-12 w-12 mb-3 opacity-50" />
              <p>暂无符合条件的预警</p>
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <AlertCard
                key={alert.id}
                id={alert.id}
                level={alert.level}
                plantName={alert.plantName}
                reason={alert.description || ALERT_TYPE_LABELS[alert.type]}
                status={
                  alert.status === 'approved' || alert.status === 'resolved' ? 'approved' :
                  alert.status === 'processing' ? 'processing' :
                  alert.status === 'rejected' ? 'approved' : 'pending'
                }
                createdAt={formatDate(alert.createdAt)}
                deadline={getCountdown(alert.createdAt, alert.level)}
                onClick={() => handleAlertClick(alert)}
              />
            ))
          )}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setSelectedAlert(null)
          setComment('')
        }}
        title={selectedAlert ? `${selectedAlert.plantName} - 预警详情` : ''}
        size="xl"
        footer={
          selectedAlert && canApprove ? (
            <>
              <Button
                variant="outline"
                onClick={() => {
                  setModalOpen(false)
                  setSelectedAlert(null)
                }}
              >
                取消
              </Button>
              <Button
                variant="danger"
                onClick={handleReject}
                loading={actionLoading}
                leftIcon={<XIcon className="h-4 w-4" />}
              >
                驳回
              </Button>
              <Button
                variant="primary"
                onClick={handleApprove}
                loading={actionLoading}
                leftIcon={<Check className="h-4 w-4" />}
              >
                通过
              </Button>
            </>
          ) : null
        }
      >
        {selectedAlert && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className={levelBadgeConfig[selectedAlert.level].className}>
                {selectedAlert.level === 1 ? <AlertTriangle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                {levelBadgeConfig[selectedAlert.level].label}
              </Badge>
              <Badge className={statusBadgeConfig[selectedAlert.status].className}>
                {statusBadgeConfig[selectedAlert.status].label}
              </Badge>
              <Badge className="bg-slate-100 text-slate-600 border-slate-200">
                {ALERT_TYPE_LABELS[selectedAlert.type]}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-slate-400 mt-0.5" />
                <div>
                  <div className="text-slate-500">所属电站</div>
                  <div className="font-medium text-slate-900">{selectedAlert.plantName}</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-slate-400 mt-0.5" />
                <div>
                  <div className="text-slate-500">触发时间</div>
                  <div className="font-medium text-slate-900">{formatDate(selectedAlert.createdAt)}</div>
                </div>
              </div>
              <div>
                <div className="text-slate-500">触发值</div>
                <div className="font-semibold text-red-600">{(selectedAlert.triggerValue * 100).toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-slate-500">阈值</div>
                <div className="font-medium text-slate-900">{(selectedAlert.threshold * 100).toFixed(1)}%</div>
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <div className="flex items-start gap-2">
                <FileText className="h-4 w-4 text-slate-400 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-slate-700">预警原因分析</div>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {selectedAlert.description || '暂无详细描述'}
                  </p>
                </div>
              </div>
              {selectedAlert.suggestion && (
                <div className="flex items-start gap-2 mt-3 pt-3 border-t border-slate-200">
                  <Check className="h-4 w-4 text-teal-500 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-slate-700">处理建议</div>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{selectedAlert.suggestion}</p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-3">历史数据趋势</h3>
              <LineChart
                data={generateHistoryData(selectedAlert)}
                series={chartSeries}
                height={220}
              />
            </div>

            {canApprove && (
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">审批意见</h3>
                <Input
                  placeholder="请填写审批意见（驳回必填）"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
            )}

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-3">审批流程</h3>
              <ApprovalTimeline nodes={buildApprovalNodes(selectedAlert)} />
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  )
}
