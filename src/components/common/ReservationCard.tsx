import { Clock, DollarSign, X, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Reservation, ReservationStatus } from "@/types";
import { RESERVATION_STATUS_LABELS } from "@/types";
import { formatDateTime } from "@/utils/date";
import { cn } from "@/lib/utils";

interface ReservationCardProps {
  reservation: Reservation;
  onCancel?: (id: string) => void;
  onApprove?: (id: string) => void;
  className?: string;
}

const statusBadgeMap: Record<ReservationStatus, "success" | "normal" | "warning" | "danger"> = {
  pending: "warning",
  approved: "normal",
  active: "success",
  completed: "normal",
  cancelled: "danger",
  rejected: "danger",
};

export default function ReservationCard({ reservation, onCancel, onApprove, className }: ReservationCardProps) {
  return (
    <div className={cn("bg-white rounded-xl border border-gray-200 p-5 transition-all duration-200 hover:shadow-md", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">{reservation.instrumentName}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{reservation.instrumentModel}</p>
        </div>
        <Badge status={statusBadgeMap[reservation.status]}>
          {RESERVATION_STATUS_LABELS[reservation.status]}
        </Badge>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="h-4 w-4 text-gray-400 shrink-0" />
          <span>{formatDateTime(reservation.startTime)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="h-4 w-4 text-gray-400 shrink-0" />
          <span>时长 {reservation.duration}小时</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <DollarSign className="h-4 w-4 text-gray-400 shrink-0" />
          <span>￥{reservation.cost}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {reservation.status === "pending" && onCancel && (
          <button onClick={(e) => { e.stopPropagation(); onCancel(reservation.id); }} className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <X className="h-3.5 w-3.5" />取消预约
          </button>
        )}
        {reservation.status === "pending" && onApprove && (
          <button onClick={(e) => { e.stopPropagation(); onApprove(reservation.id); }} className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors">
            <CheckCircle2 className="h-3.5 w-3.5" />审批
          </button>
        )}
      </div>
    </div>
  );
}
