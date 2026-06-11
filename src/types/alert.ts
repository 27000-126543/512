export type AlertLevel = 1 | 2;
export type AlertType = 'efficiency' | 'fault';
export type AlertStatus = 'pending' | 'processing' | 'approved' | 'rejected' | 'resolved';
export type AlertStep = 0 | 1 | 2 | 3;

export interface AlertApproval {
  step: number;
  role: string;
  userId?: string;
  userName?: string;
  approved?: boolean;
  comment?: string;
  approvedAt?: string;
}

export interface Alert {
  id: string;
  plantId: string;
  plantName: string;
  level: AlertLevel;
  type: AlertType;
  triggerValue: number;
  threshold: number;
  status: AlertStatus;
  createdAt: string;
  escalatedAt?: string;
  resolvedAt?: string;
  currentStep: AlertStep;
  approvals: AlertApproval[];
  description?: string;
  suggestion?: string;
  affectedStrings?: string[];
}

export interface ApproveAlertRequest {
  step: number;
  approved: boolean;
  comment: string;
}

export const ALERT_LEVEL_LABELS: Record<AlertLevel, string> = {
  1: '一级预警',
  2: '二级预警',
};

export const ALERT_TYPE_LABELS: Record<AlertType, string> = {
  efficiency: '发电效率低下',
  fault: '组串故障',
};

export const ALERT_STATUS_LABELS: Record<AlertStatus, string> = {
  pending: '待处理',
  processing: '处理中',
  approved: '已批准',
  rejected: '已驳回',
  resolved: '已解决',
};

export const ALERT_STEP_LABELS: Record<AlertStep, string> = {
  0: '待确认',
  1: '待复核',
  2: '待批准',
  3: '已完成',
};
