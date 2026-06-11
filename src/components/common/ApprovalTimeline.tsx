import { Check, Clock, User, FileText, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ApprovalNodeStatus = 'pending' | 'current' | 'completed' | 'rejected'

export interface ApprovalNode {
  id: string
  title: string
  role: string
  status: ApprovalNodeStatus
  operator?: string
  time?: string
  comment?: string
  icon?: LucideIcon
}

interface ApprovalTimelineProps {
  nodes: ApprovalNode[]
  className?: string
}

const statusConfig: Record<
  ApprovalNodeStatus,
  {
    lineColor: string
    iconBg: string
    iconColor: string
    label: string
    labelColor: string
  }
> = {
  pending: {
    lineColor: 'bg-slate-200',
    iconBg: 'bg-slate-100',
    iconColor: 'text-slate-400',
    label: '待处理',
    labelColor: 'text-slate-500',
  },
  current: {
    lineColor: 'bg-teal-500',
    iconBg: 'bg-teal-500',
    iconColor: 'text-white',
    label: '处理中',
    labelColor: 'text-teal-600',
  },
  completed: {
    lineColor: 'bg-teal-500',
    iconBg: 'bg-teal-500',
    iconColor: 'text-white',
    label: '已通过',
    labelColor: 'text-teal-600',
  },
  rejected: {
    lineColor: 'bg-red-300',
    iconBg: 'bg-red-500',
    iconColor: 'text-white',
    label: '已驳回',
    labelColor: 'text-red-600',
  },
}

export default function ApprovalTimeline({ nodes, className }: ApprovalTimelineProps) {
  return (
    <div className={cn('w-full', className)}>
      <div className="relative">
        {nodes.map((node, index) => {
          const config = statusConfig[node.status]
          const isLast = index === nodes.length - 1
          const Icon = node.icon || (node.status === 'completed' ? Check : User)
          const isPulse = node.status === 'current'

          return (
            <div key={node.id} className="relative flex gap-4 pb-6 last:pb-0">
              {!isLast && (
                <div className="absolute left-5 top-10 h-[calc(100%-2.5rem)] w-0.5">
                  <div
                    className={cn(
                      'h-full w-full transition-colors duration-500',
                      config.lineColor
                    )}
                  />
                </div>
              )}

              <div className="relative z-10 flex shrink-0 items-start">
                <div
                  className={cn(
                    'relative flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-all duration-300',
                    config.iconBg,
                    config.iconColor,
                    isPulse && 'animate-pulse'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {isPulse && (
                    <span className="absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-20 animate-ping" />
                  )}
                </div>
              </div>

              <div className="flex-1 pt-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-slate-900">{node.title}</h4>
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-xs font-medium',
                      node.status === 'completed' && 'bg-teal-50',
                      node.status === 'current' && 'bg-teal-50',
                      node.status === 'rejected' && 'bg-red-50',
                      node.status === 'pending' && 'bg-slate-100',
                      config.labelColor
                    )}
                  >
                    {config.label}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  <span className="font-medium text-slate-600">{node.role}</span>
                </p>

                {node.operator && (
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
                    <User className="h-3.5 w-3.5 text-slate-400" />
                    <span>{node.operator}</span>
                  </div>
                )}

                {node.time && (
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{node.time}</span>
                  </div>
                )}

                {node.comment && (
                  <div className="mt-2 rounded-lg bg-slate-50 p-3">
                    <div className="flex items-start gap-1.5">
                      <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="text-xs text-slate-600">{node.comment}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
