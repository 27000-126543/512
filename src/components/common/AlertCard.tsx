import { AlertTriangle, AlertCircle, MapPin, Clock, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export type AlertLevel = 1 | 2
export type AlertStatus = 'pending' | 'processing' | 'approved' | 'resolved'

interface AlertCardProps {
  id: string
  level: AlertLevel
  plantName: string
  province?: string
  reason: string
  status: AlertStatus
  deadline?: number
  createdAt: string
  onClick?: () => void
  className?: string
}

const levelConfig = {
  1: {
    label: '一级预警',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    badgeBg: 'bg-orange-500',
    icon: AlertTriangle,
  },
  2: {
    label: '二级预警',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    badgeBg: 'bg-red-500',
    icon: AlertCircle,
  },
}

const statusConfig: Record<AlertStatus, { label: string; className: string }> = {
  pending: { label: '待处理', className: 'bg-amber-100 text-amber-700' },
  processing: { label: '处理中', className: 'bg-blue-100 text-blue-700' },
  approved: { label: '已审批', className: 'bg-teal-100 text-teal-700' },
  resolved: { label: '已解决', className: 'bg-slate-100 text-slate-600' },
}

const formatCountdown = (seconds: number) => {
  if (seconds <= 0) return '已超时'
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  if (hours > 0) return `${hours}小时${minutes}分`
  return `${minutes}分钟`
}

export default function AlertCard({
  level,
  plantName,
  province,
  reason,
  status,
  deadline,
  createdAt,
  onClick,
  className,
}: AlertCardProps) {
  const config = levelConfig[level]
  const statusInfo = statusConfig[status]
  const Icon = config.icon
  const isOverdue = deadline !== undefined && deadline <= 0

  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative overflow-hidden rounded-xl border p-4 cursor-pointer transition-all duration-200',
        'hover:shadow-md hover:-translate-y-0.5',
        config.bgColor,
        config.borderColor,
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-sm',
              config.badgeBg
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-sm font-semibold text-slate-900">{plantName}</h3>
              <span
                className={cn(
                  'shrink-0 rounded-md px-2 py-0.5 text-xs font-medium',
                  statusInfo.className
                )}
              >
                {statusInfo.label}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
              <span className={cn('font-medium', level === 2 ? 'text-red-600' : 'text-orange-600')}>
                {config.label}
              </span>
              {province && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {province}
                </span>
              )}
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-slate-600">{reason}</p>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-200/50 pt-3">
        <span className="text-xs text-slate-500">{createdAt}</span>
        {deadline !== undefined && (
          <div
            className={cn(
              'flex items-center gap-1 text-xs font-medium',
              isOverdue ? 'text-red-600' : level === 2 ? 'text-red-500' : 'text-orange-500'
            )}
          >
            <Clock className="h-3.5 w-3.5" />
            {isOverdue ? '已超时' : formatCountdown(deadline)}
          </div>
        )}
      </div>
    </div>
  )
}
