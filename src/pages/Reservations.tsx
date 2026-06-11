import { useState, useEffect } from 'react';
import { CalendarCheck, X, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Tabs } from '@/components/ui/Tabs';
import { useAuthStore } from '@/store/useAuthStore';
import { useReservationStore } from '@/store/useReservationStore';
import { formatDate, formatCost, formatDuration } from '@/utils';
import { RESERVATION_STATUS_LABELS } from '@/types';
import type { Reservation, ReservationStatus } from '@/types';
import type { BadgeProps } from '@/components/ui/Badge';

const statusToBadge: Record<ReservationStatus, BadgeProps['status']> = {
  pending: 'warning',
  approved: 'success',
  active: 'normal',
  completed: 'normal',
  cancelled: 'danger',
  rejected: 'danger',
};

const filterTabs = [
  { key: 'all', label: '\u5168\u90e8' },
  { key: 'pending', label: '\u5f85\u5ba1\u6279' },
  { key: 'approved', label: '\u5df2\u901a\u8fc7' },
  { key: 'active', label: '\u4f7f\u7528\u4e2d' },
  { key: 'completed', label: '\u5df2\u5b8c\u6210' },
  { key: 'cancelled', label: '\u5df2\u53d6\u6d88' },
];

function ReservationCard({ reservation, onCancel }: { reservation: Reservation; onCancel: (r: Reservation) => void }) {
  const badgeStatus = statusToBadge[reservation.status];
  const statusLabel = RESERVATION_STATUS_LABELS[reservation.status];
  const canCancel = reservation.status === 'pending' || reservation.status === 'approved';
  return (
    <Card hoverable>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <CalendarCheck className="h-4 w-4 text-primary-500 flex-shrink-0" />
              <h3 className="font-medium text-gray-900 truncate">{reservation.instrumentName}</h3>
            </div>
            <p className="text-sm text-gray-500">{reservation.instrumentModel}</p>
          </div>
          <Badge status={badgeStatus} dot>{statusLabel}</Badge>
        </div>
        <div className="mt-3 space-y-1.5 text-sm text-gray-600">
          <div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{reservation.startTime} ~ {reservation.endTime}</div>
          <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{formatCost(reservation.cost)}</div>
        </div>
        {reservation.purpose && <p className="mt-2 text-sm text-gray-500 line-clamp-1">\u7528\u9014\uff1a{reservation.purpose}</p>}
        {canCancel && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <Button size="sm" variant="danger" onClick={() => onCancel(reservation)}>\u53d6\u6d88\u9884\u7ea6</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function Reservations() {
  const { user } = useAuthStore();
  const { reservations, fetchReservations, cancelReservation } = useReservationStore();
  const [activeTab, setActiveTab] = useState('all');
  const [cancelTarget, setCancelTarget] = useState<Reservation | null>(null);
  const [cancelReason, setCancelReason] = useState('');

  useEffect(() => { fetchReservations(); }, []);

  const myReservations = reservations
    .filter(r => r.userId === user?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const filtered = activeTab === 'all'
    ? myReservations
    : myReservations.filter(r => r.status === activeTab);

  const handleCancel = (r: Reservation) => {
    setCancelTarget(r);
    setCancelReason('');
  };

  const confirmCancel = () => {
    if (cancelTarget) {
      cancelReservation(cancelTarget.id, cancelReason || undefined);
      setCancelTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">\u6211\u7684\u9884\u7ea6</h1>
      <Tabs items={filterTabs} activeKey={activeTab} onChange={setActiveTab} />
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-gray-400">\u6682\u65e0\u9884\u7ea6\u8bb0\u5f55</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(r => (
            <ReservationCard key={r.id} reservation={r} onCancel={handleCancel} />
          ))}
        </div>
      )}

      <Modal open={!!cancelTarget} onClose={() => setCancelTarget(null)} title="\u53d6\u6d88\u9884\u7ea6" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">\u786e\u5b9a\u8981\u53d6\u6d88\u9884\u7ea6\u201c{cancelTarget?.instrumentName}\u201d\u5417\uff1f</p>
          <Input value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} placeholder="\u53d6\u6d88\u539f\u56e0\uff08\u9009\u586b\uff09" />
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setCancelTarget(null)}>\u8fd4\u56de</Button>
          <Button variant="danger" onClick={confirmCancel}>\u786e\u5b9a\u53d6\u6d88</Button>
        </div>
      </Modal>
    </div>
  );
}
