import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarPlus, CalendarCheck, Microscope, Bell, Clock, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/store/useAuthStore';
import { useReservationStore } from '@/store/useReservationStore';
import { useNotificationStore } from '@/store/useNotificationStore';
import { formatDate } from '@/utils';
import type { BadgeProps } from '@/components/ui/Badge';

const statusMap: Record<string, { status: BadgeProps['status']; label: string }> = {
  pending: { status: 'warning', label: '\u5f85\u5ba1\u6279' },
  approved: { status: 'success', label: '\u5df2\u901a\u8fc7' },
  active: { status: 'normal', label: '\u4f7f\u7528\u4e2d' },
  completed: { status: 'normal', label: '\u5df2\u5b8c\u6210' },
  cancelled: { status: 'danger', label: '\u5df2\u53d6\u6d88' },
  rejected: { status: 'danger', label: '\u5df2\u9a73\u56de' },
};

const quickEntries = [
  { key: 'new-reservation', label: '\u65b0\u5efa\u9884\u7ea6', icon: CalendarPlus, color: 'bg-teal-500', path: '/reservation/new' },
  { key: 'my-reservations', label: '\u6211\u7684\u9884\u7ea6', icon: CalendarCheck, color: 'bg-blue-500', path: '/reservations' },
  { key: 'instruments', label: '\u4eea\u5668\u8bbe\u5907', icon: Microscope, color: 'bg-purple-500', path: '/instruments' },
  { key: 'notifications', label: '\u6d88\u606f\u901a\u77e5', icon: Bell, color: 'bg-amber-500', path: '/notifications' },
];

export default function Workspace() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { reservations, fetchReservations } = useReservationStore();
  const { notifications, fetchNotifications } = useNotificationStore();

  useEffect(() => {
    fetchReservations();
    fetchNotifications();
  }, []);

  const today = new Date();
  const dateStr = `${today.getFullYear()}\u5e74${today.getMonth() + 1}\u6708${today.getDate()}\u65e5`;

  const myReservations = reservations
    .filter(r => r.userId === user?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const recentNotifications = [...notifications]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">\u6b22\u8fce\u56de\u6765\uff0c{user?.name || '\u7528\u6237'}</h1>
        <p className="text-gray-500 mt-1">{dateStr}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickEntries.map(entry => (
          <Card key={entry.key} hoverable className="cursor-pointer" onClick={() => navigate(entry.path)}>
            <CardContent className="flex flex-col items-center py-6">
              <div className={`${entry.color} w-14 h-14 rounded-xl flex items-center justify-center mb-3`}>
                <entry.icon className="h-7 w-7 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">{entry.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-0">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-500" />
              <h2 className="font-semibold text-gray-900">\u6700\u8fd1\u9884\u7ea6</h2>
            </div>
            {myReservations.length === 0 ? (
              <div className="py-12 text-center text-gray-400">\u6682\u65e0\u9884\u7ea6\u8bb0\u5f55</div>
            ) : (
              <div className="divide-y divide-gray-50">
                {myReservations.map(r => {
                  const sm = statusMap[r.status] || { status: 'normal' as BadgeProps['status'], label: r.status };
                  return (
                    <div key={r.id} className="px-5 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">{r.instrumentName}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{r.startTime} ~ {r.endTime}</p>
                      </div>
                      <Badge status={sm.status} dot>{sm.label}</Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-amber-500" />
              <h2 className="font-semibold text-gray-900">\u6700\u65b0\u6d88\u606f</h2>
            </div>
            {recentNotifications.length === 0 ? (
              <div className="py-12 text-center text-gray-400">\u6682\u65e0\u6d88\u606f</div>
            ) : (
              <div className="divide-y divide-gray-50">
                {recentNotifications.map(n => (
                  <div key={n.id} className="px-5 py-3 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-2">
                      {!n.read && <span className="w-2 h-2 rounded-full bg-danger-500 flex-shrink-0" />}
                      <p className="text-sm font-medium text-gray-900 truncate">{n.title}</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">{n.content}</p>
                    <p className="text-xs text-gray-400 mt-1">{formatDate(n.createdAt)}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
