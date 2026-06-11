import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeStatus = "normal" | "warning" | "danger" | "success";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: BadgeStatus;
  dot?: boolean;
}

const statusStyles: Record<BadgeStatus, string> = {
  normal: "bg-gray-100 text-gray-700 border-gray-200",
  warning: "bg-warning-50 text-warning-700 border-warning-200",
  danger: "bg-danger-50 text-danger-700 border-danger-200",
  success: "bg-success-50 text-success-700 border-success-200",
};

const dotStyles: Record<BadgeStatus, string> = {
  normal: "bg-gray-500",
  warning: "bg-warning-500",
  danger: "bg-danger-500",
  success: "bg-success-500",
};

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, status = "normal", dot = false, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-md border",
        statusStyles[status],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotStyles[status])}
        />
      )}
      {children}
    </span>
  )
);
Badge.displayName = "Badge";

export { Badge };
