import { Microscope, MapPin, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Instrument, InstrumentStatus } from "@/types";
import { INSTRUMENT_STATUS_LABELS, INSTRUMENT_CATEGORY_LABELS } from "@/types";
import { cn } from "@/lib/utils";

interface InstrumentCardProps {
  instrument: Instrument;
  onSelect?: (instrument: Instrument) => void;
  className?: string;
}

const statusBadgeMap: Record<InstrumentStatus, "success" | "normal" | "warning" | "danger"> = {
  available: "success",
  in_use: "normal",
  maintenance: "warning",
  offline: "danger",
};

export default function InstrumentCard({ instrument, onSelect, className }: InstrumentCardProps) {
  return (
    <div
      onClick={() => onSelect?.(instrument)}
      className={cn(
        "bg-white rounded-xl border border-gray-200 p-5 transition-all duration-200",
        "hover:shadow-md hover:border-primary-200 cursor-pointer",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">{instrument.name}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{instrument.model}</p>
        </div>
        <Badge status={statusBadgeMap[instrument.status]}>
          {INSTRUMENT_STATUS_LABELS[instrument.status]}
        </Badge>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
          <span className="truncate">{instrument.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <DollarSign className="h-4 w-4 text-gray-400 shrink-0" />
          <span>￥{instrument.rate}/小时</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Microscope className="h-4 w-4 text-gray-400 shrink-0" />
          <span>{INSTRUMENT_CATEGORY_LABELS[instrument.category]}</span>
        </div>
      </div>
    </div>
  );
}
