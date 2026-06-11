export type NotificationType =
  | 'reservation_approved'
  | 'reservation_rejected'
  | 'reservation_reminder'
  | 'instrument_maintenance'
  | 'system';

export const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  reservation_approved: '预约审批通过',
  reservation_rejected: '预约被驳回',
  reservation_reminder: '预约提醒',
  instrument_maintenance: '仪器维护通知',
  system: '系统通知',
};

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  content: string;
  userId: string;
  read: boolean;
  createdAt: string;
  relatedId?: string;
}
