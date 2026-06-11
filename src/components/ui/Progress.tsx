import * as React from "react";
import { cn } from "@/lib/utils";

export type ProgressStatus = "normal" | "warning" | "danger" | "success";

export interface ProgressProps {
  percent: number;
  status?: ProgressStatus;
  showInfo?: boolean;
  strokeWidth?: number;
  className?: string;
  format?: (percent: number) => string;
}

const statusColor: Record<ProgressStatus, string> = {
  normal: "bg-primary-600",
  warning: "bg-warning-500",
  danger: "bg-danger-500",
  success: "bg-success-500",
};

const getStatus = (percent: number, status?: ProgressStatus): ProgressStatus => {
  if (status) return status;
  if (percent >= 100) return "success";
  if (percent >= 80) return "warning";
  if (percent <= 20) return "danger";
  return "normal";
};

const Progress: React.FC<ProgressProps> = ({
  percent,
  status,
  showInfo = true,
  strokeWidth = 8,
  className,
  format,
}) => {
  const clampedPercent = Math.min(100, Math.max(0, percent));
  const currentStatus = getStatus(clampedPercent, status);
  const displayText = format ? format(clampedPercent) : `${clampedPercent}%`;

  return (
    <div className={cn("flex items-center gap-3 w-full", className)}>
      <div
        className="flex-1 bg-gray-200 rounded-full overflow-hidden"
        style={{ height: strokeWidth }}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            statusColor[currentStatus]
          )}
          style={{ width: `${clampedPercent}%` }}
        />
      </div>
      {showInfo && (
        <span
          className={cn(
            "text-sm font-medium shrink-0 min-w-[42px] text-right",
            currentStatus === "success" && "text-success-600",
            currentStatus === "warning" && "text-warning-600",
            currentStatus === "danger" && "text-danger-600",
            currentStatus === "normal" && "text-gray-600"
          )}
        >
          {displayText}
        </span>
      )}
    </div>
  );
};

export { Progress };
