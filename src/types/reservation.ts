export type ReservationStatus =
  | 'pending'
  | 'approved'
  | 'active'
  | 'completed'
  | 'cancelled'
  | 'rejected';

export const RESERVATION_STATUS_LABELS: Record<ReservationStatus, string> = {
  pending: '待审批',
  approved: '已批准',
  active: '使用中',
  completed: '已完成',
  cancelled: '已取消',
  rejected: '已驳回',
};

export interface Reservation {
  id: string;
  instrumentId: string;
  instrumentName: string;
  instrumentModel: string;
  userId: string;
  userName: string;
  startTime: string;
  endTime: string;
  duration: number;
  cost: number;
  status: ReservationStatus;
  purpose: string;
  createdAt: string;
  approvedAt?: string;
  approvedBy?: string;
  cancelledAt?: string;
  cancelReason?: string;
  rejectedAt?: string;
  rejectedBy?: string;
  rejectReason?: string;
  updatedAt?: string;
}
