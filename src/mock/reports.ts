import type { ReportSummary, ReportDetail } from '../types';

export const mockReportSummaries: ReportSummary[] = [
  {
    id: 'r001',
    week: '2024年第23周 (06.03-06.09)',
    generatedAt: '2024-06-10T08:00:00.000Z',
    type: 'weekly',
    plantCount: 24,
    totalGeneration: 12586.45,
  },
  {
    id: 'r002',
    week: '2024年第22周 (05.27-06.02)',
    generatedAt: '2024-06-03T08:00:00.000Z',
    type: 'weekly',
    plantCount: 24,
    totalGeneration: 11987.32,
  },
  {
    id: 'r003',
    week: '2024年第21周 (05.20-05.26)',
    generatedAt: '2024-05-27T08:00:00.000Z',
    type: 'weekly',
    plantCount: 24,
    totalGeneration: 12105.78,
  },
  {
    id: 'r004',
    week: '2024年第20周 (05.13-05.19)',
    generatedAt: '2024-05-20T08:00:00.000Z',
    type: 'weekly',
    plantCount: 24,
    totalGeneration: 11562.90,
  },
  {
    id: 'r005',
    week: '2024年第19周 (05.06-05.12)',
    generatedAt: '2024-05-13T08:00:00.000Z',
    type: 'weekly',
    plantCount: 24,
    totalGeneration: 10876.54,
  },
  {
    id: 'r006',
    week: '2024年第18周 (04.29-05.05)',
    generatedAt: '2024-05-06T08:00:00.000Z',
    type: 'weekly',
    plantCount: 24,
    totalGeneration: 10234.67,
  },
];

const buildReportDetail = (summary: ReportSummary): ReportDetail => {
  const isLatest = summary.id === 'r001';
  return {
    id: summary.id,
    period: summary.week,
    week: summary.week,
    generatedAt: summary.generatedAt,
    type: 'weekly',
    totalGeneration: summary.totalGeneration!,
    yoy: Number((5.2 + Math.random() * 3).toFixed(2)),
    mom: Number((isLatest ? 5.0 : (Math.random() - 0.3) * 6).toFixed(2)),
    totalCapacity: 1165,
    averagePR: Number((0.78 + Math.random() * 0.05).toFixed(3)),
    averageEfficiency: Number((0.82 + Math.random() * 0.04).toFixed(3)),
    faultDistribution: [
      { type: '组件故障', count: 12, percentage: 32.4 },
      { type: '逆变器故障', count: 8, percentage: 21.6 },
      { type: '接线问题', count: 7, percentage: 18.9 },
      { type: '通讯中断', count: 5, percentage: 13.5 },
      { type: '其他', count: 5, percentage: 13.6 },
    ],
    degradationTrend: [
      { month: '2024-01', rate: 0.42 },
      { month: '2024-02', rate: 0.45 },
      { month: '2024-03', rate: 0.48 },
      { month: '2024-04', rate: 0.52 },
      { month: '2024-05', rate: 0.55 },
      { month: '2024-06', rate: 0.58 },
    ],
    cleaningPlans: [
      { plantName: '甘肃酒泉光伏电站', area: 'A区组件表面', priority: 'high' },
      { plantName: '新疆乌鲁木齐光伏电站', area: 'B/C区组件', priority: 'high' },
      { plantName: '宁夏银川光伏电站', area: '全区域组件', priority: 'medium' },
      { plantName: '内蒙古呼和浩特光伏电站', area: 'A区', priority: 'medium' },
      { plantName: '青海西宁光伏电站', area: 'B区边缘组件', priority: 'low' },
    ],
    replacementBatches: [
      { batchId: 'B202406001', componentType: '组串逆变器', plantName: '江苏苏州光伏电站', quantity: 3 },
      { batchId: 'B202406002', componentType: '光伏组件', plantName: '甘肃酒泉光伏电站', quantity: 15 },
      { batchId: 'B202406003', componentType: '汇流箱', plantName: '广东深圳光伏电站', quantity: 2 },
      { batchId: 'B202406004', componentType: '直流线缆', plantName: '新疆乌鲁木齐光伏电站', quantity: 8 },
    ],
    summary: `本周全国电站整体运行良好，总发电量${summary.totalGeneration?.toFixed(2)}MWh，同比上升5.8%，环比上升5.0%。西北地区电站受沙尘天气影响，部分电站效率有所下降，已安排清洗计划。华东、华南地区电站运行稳定，发电效率保持较高水平。`,
    recommendations: [
      '建议优先完成甘肃、新疆区域高优先级组件清洗任务，预计可恢复发电量3%-5%',
      '江苏苏州电站3台逆变器故障，建议加快备件采购和更换进度',
      '进入夏季高温期，建议加强逆变器散热检查，防止过热降额',
      '持续关注西北地区沙尘天气，及时调整清洗计划频次',
    ],
  };
};

export const mockReportDetails: Record<string, ReportDetail> = mockReportSummaries.reduce(
  (acc, summary) => {
    acc[summary.id] = buildReportDetail(summary);
    return acc;
  },
  {} as Record<string, ReportDetail>
);

export const getReportById = (id: string): ReportDetail | undefined => {
  return mockReportDetails[id];
};

export const getReportSummaries = (): ReportSummary[] => {
  return mockReportSummaries;
};
