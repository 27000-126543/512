import { cn } from "@/lib/utils";
import { formatRelativeTime } from "@/utils/date";
import type { Notification } from "@/types";

interface NotificationItemProps {
  notification: Notification;
  onRead?: (id: string) => void;
  className?: string;
}

export default function NotificationItem({ notification, onRead, className }: NotificationItemProps) {
  return (
    <div
      onClick={() => onRead?.(notification.id)}
      className={cn(
        "flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-gray-50",
        !notification.read && "bg-primary-50/40",
        className
      )}
    >
      {!notification.read && (
        <span className="flex-shrink-0 w-2 h-2 mt-2 bg-primary-500 rounded-full" />
      )}
      {notification.read && <span className="flex-shrink-0 w-2 h-2 mt-2" />}
      <div className="flex-1 min-w-0">
        <p className={cn("text-sm", notification.read ? "text-gray-600" : "text-gray-900 font-medium")}>
          {notification.title}
        </p>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{notification.content}</p>
        <p className="text-xs text-gray-400 mt-1">{formatRelativeTime(notification.createdAt)}</p>
      </div>
    </div>
  );
}
