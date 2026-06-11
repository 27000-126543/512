import { useState, useEffect } from 'react';
import { Bell, Inbox, CheckCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useNotificationStore } from '@/store/useNotificationStore';
import { formatRelativeTime } from '@/utils';
import { NOTIFICATION_TYPE_LABELS } from '@/types';
import type { Notification, NotificationType } from '@/types';

const typeColors: Record<NotificationType, string> = {
  system: 'bg-blue-100 text-blue-600',
  reservation_approved: 'bg-green-100 text-green-600',
  reservation_rejected: 'bg-red-100 text-red-600',
  reservation_reminder: 'bg-amber-100 text-amber-600',
  instrument_maintenance: 'bg-teal-100 text-teal-600',
};

function NotificationItem({ notification, onRead }: { notification: Notification; onRead: (id: string) => void }) {
  const typeLabel = NOTIFICATION_TYPE_LABELS[notification.type];
  const colorClass = typeColors[notification.type];
  return (
    <div className={`flex gap-3 p-4 rounded-lg border transition-colors ${notification.read ? 'border-gray-100 bg-white' : 'border-primary-100 bg-primary-50/30'}`} onClick={() => { if (!notification.read) onRead(notification.id); }}>
      <div className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium ${colorClass}`}>{typeLabel[0]}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-gray-900 truncate">{notification.title}</p>
          {!notification.read && <span className="w-2 h-2 rounded-full bg-danger-500 flex-shrink-0" />}
        </div>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{notification.content}</p>
        <p className="text-xs text-gray-400 mt-1.5">{formatRelativeTime(notification.createdAt)}</p>
      </div>
    </div>
  );
}

export default function Notifications() {
  const { notifications, fetchNotifications, markAsRead, markAllAsRead } = useNotificationStore();

  useEffect(() => { fetchNotifications(); }, []);

  const sorted = [...notifications].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">\u6d88\u606f\u901a\u77e5</h1>
        {sorted.some(n => !n.read) && (
          <Button size="sm" variant="outline" leftIcon={<CheckCheck className="h-4 w-4" />} onClick={markAllAsRead}>\u5168\u90e8\u5df2\u8bfb</Button>
        )}
      </div>
      {sorted.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-gray-400">
          <Inbox className="h-16 w-16 mb-4 stroke-1" />
          <p className="text-lg">\u6682\u65e0\u6d88\u606f</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map(n => <NotificationItem key={n.id} notification={n} onRead={markAsRead} />)}
        </div>
      )}
    </div>
  );
}
