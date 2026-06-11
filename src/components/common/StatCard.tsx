import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  unit?: string
  trend?: number
  trendLabel?: string
  icon?: LucideIcon
  gradient?: "teal" | "amber" | "blue" | "purple" | "green"
  className?: string
}

const gradientMap = {
  teal: "from-teal-600 to-teal-400",
  amber: "from-amber-500 to-amber-400",
  blue: "from-blue-600 to-blue-400",
  purple: "from-purple-600 to-purple-400",
  green: "from-emerald-600 to-emerald-400",
}

export default function StatCard({
  title,
  value,
  unit,
  trend,
  trendLabel = "较上期",
  icon: Icon,
  gradient = "teal",
  className,
}: StatCardProps) {
  const isPositive = trend !== undefined && trend >= 0
  const showTrend = trend !== undefined

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl p-5 shadow-sm",
        "bg-gradient-to-br",
        gradientMap[gradient],
        "text-white",
        "transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5",
        className
      )}
    >
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <span className="text-sm font-medium text-white/90">{title}</span>
          {Icon && (
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
              <Icon className="h-5 w-5" />
            </div>
          )}
        </div>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-3xl font-bold tracking-tight">{value}</span>
          {unit && <span className="text-base font-medium text-white/80">{unit}</span>}
        </div>
        {showTrend && (
          <div className="mt-3 flex items-center gap-1.5">
            {isPositive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span className="text-sm font-medium">
              {isPositive ? "+" : ""}
              {trend?.toFixed(1)}%
            </span>
            <span className="text-sm text-white/70">{trendLabel}</span>
          </div>
        )}
      </div>
      <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/5" />
    </div>
  )
}
