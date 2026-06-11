export type PlantStatus = 'normal' | 'warning' | 'fault';

export interface StringHistoryData {
  time: string;
  power: number;
  temp: number;
}

export interface StringData {
  id: string;
  plantId: string;
  name: string;
  power: number;
  temperature: number;
  efficiency: number;
  status: PlantStatus;
  history7d: StringHistoryData[];
}

export interface Plant {
  id: string;
  name: string;
  province: string;
  city?: string;
  address?: string;
  capacity: number;
  currentPower: number;
  todayGeneration: number;
  totalGeneration?: number;
  efficiency: number;
  pr: number;
  temperature: number;
  irradiance: number;
  status: PlantStatus;
  strings: StringData[];
  commissioningDate?: string;
  managerId?: string;
  managerName?: string;
}

export interface PlantSummary {
  totalCapacity: number;
  todayGeneration: number;
  currentPower: number;
  averagePR: number;
  plantCount: number;
  normalCount: number;
  warningCount: number;
  faultCount: number;
}

export interface PlantRankingItem {
  rank: number;
  plantId: string;
  plantName: string;
  province: string;
  value: number;
  trend: number;
}

export interface ProvinceData {
  name: string;
  code: string;
  capacity: number;
  generation: number;
  plantCount: number;
  averagePR: number;
}

export const PROVINCES: { name: string; code: string }[] = [
  { name: '北京', code: 'BJ' },
  { name: '天津', code: 'TJ' },
  { name: '河北', code: 'HE' },
  { name: '山西', code: 'SX' },
  { name: '内蒙古', code: 'NM' },
  { name: '辽宁', code: 'LN' },
  { name: '吉林', code: 'JL' },
  { name: '黑龙江', code: 'HL' },
  { name: '上海', code: 'SH' },
  { name: '江苏', code: 'JS' },
  { name: '浙江', code: 'ZJ' },
  { name: '安徽', code: 'AH' },
  { name: '福建', code: 'FJ' },
  { name: '江西', code: 'JX' },
  { name: '山东', code: 'SD' },
  { name: '河南', code: 'HA' },
  { name: '湖北', code: 'HB' },
  { name: '湖南', code: 'HN' },
  { name: '广东', code: 'GD' },
  { name: '广西', code: 'GX' },
  { name: '海南', code: 'HI' },
  { name: '重庆', code: 'CQ' },
  { name: '四川', code: 'SC' },
  { name: '贵州', code: 'GZ' },
  { name: '云南', code: 'YN' },
  { name: '西藏', code: 'XZ' },
  { name: '陕西', code: 'SN' },
  { name: '甘肃', code: 'GS' },
  { name: '青海', code: 'QH' },
  { name: '宁夏', code: 'NX' },
  { name: '新疆', code: 'XJ' },
];
