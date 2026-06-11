export type ReportType = 'weekly';
export type Priority = 'high' | 'medium' | 'low';

export interface FaultDistribution {
  type: string;
  count: number;
  percentage: number;
}

export interface DegradationTrend {
  month: string;
  rate: number;
}

export interface CleaningPlan {
  plantName: string;
  area: string;
  priority: Priority;
}

export interface ReplacementBatch {
  batchId: string;
  componentType: string;
  plantName: string;
  quantity: number;
}

export interface ReportSummary {
  id: string;
  week: string;
  generatedAt: string;
  type: ReportType;
  plantCount?: number;
  totalGeneration?: number;
}

export interface ReportDetail {
  id: string;
  period: string;
  week: string;
  generatedAt: string;
  type: ReportType;
  totalGeneration: number;
  yoy: number;
  mom: number;
  totalCapacity: number;
  averagePR: number;
  averageEfficiency: number;
  faultDistribution: FaultDistribution[];
  degradationTrend: DegradationTrend[];
  cleaningPlans: CleaningPlan[];
  replacementBatches: ReplacementBatch[];
  summary?: string;
  recommendations?: string[];
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
};
