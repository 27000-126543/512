import * as React from "react";
import { Check, Clock, X, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export type TimelineItemStatus = "completed" | "current" | "pending" | "rejected";

export interface TimelineItem {
  id: string;
  title: string;
  description?: React.ReactNode;
  time?: string;
  status?: TimelineItemStatus;
  operator?: string;
  extra?: React.ReactNode;
}

export interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

const statusIcon: Record<TimelineItemStatus, React.ReactNode> = {
  completed: <Check className="h-3.5 w-3.5" />,
  current: <Circle className="h-3.5 w-3.5 fill-current" />,
  pending: <Clock className="h-3.5 w-3.5" />,
  rejected: <X className="h-3.5 w-3.5" />,
};

const statusStyles: Record<TimelineItemStatus, string> = {
  completed: "bg-success-500 border-success-500 text-white",
  current: "bg-primary-600 border-primary-600 text-white",
  pending: "bg-white border-gray-300 text-gray-400",
  rejected: "bg-danger-500 border-danger-500 text-white",
};

const titleStyles: Record<TimelineItemStatus, string> = {
  completed: "text-gray-900",
  current: "text-primary-700 font-semibold",
  pending: "text-gray-400",
  rejected: "text-danger-700",
};

const lineStyles: Record<TimelineItemStatus, string> = {
  completed: "bg-success-500",
  current: "bg-gray-200",
  pending: "bg-gray-200",
  rejected: "bg-danger-500",
};

const Timeline: React.FC<TimelineProps> = ({ items, className }) => {
  return (
    <ol className={cn("relative border-l border-gray-200 ml-3", className)}>
      {items.map((item, index) => {
        const status: TimelineItemStatus = item.status || "pending";
        const isLast = index === items.length - 1;
        return (
          <li key={item.id} className="ml-6 pb-8 last:pb-0">
            {!isLast && (
              <span
                className={cn(
                  "absolute left-[-3px] w-0.5",
                  "top-6 -bottom-8",
                  lineStyles[status]
                )}
              />
            )}
            <span
              className={cn(
                "absolute -left-[15px] flex items-center justify-center",
                "w-7 h-7 rounded-full border-2 shadow-sm",
                statusStyles[status]
              )}
            >
              {statusIcon[status]}
            </span>
            <div className="pt-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className={cn("text-sm", titleStyles[status])}>
                  {item.title}
                </h4>
                {item.operator && (
                  <span className="text-xs text-gray-500">
                    操作人：{item.operator}
                  </span>
                )}
                {item.time && (
                  <time className="text-xs text-gray-400 ml-auto">
                    {item.time}
                  </time>
                )}
              </div>
              {item.description && (
                <p className="mt-1 text-sm text-gray-500">{item.description}</p>
              )}
              {item.extra && <div className="mt-2">{item.extra}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export { Timeline };
