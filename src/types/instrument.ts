export type InstrumentStatus = 'available' | 'in_use' | 'maintenance' | 'offline';

export type InstrumentCategory =
  | 'spectroscopy'
  | 'microscopy'
  | 'mass_spectrometry'
  | 'thermal_analysis'
  | 'chromatography'
  | 'mechanical';

export const INSTRUMENT_CATEGORY_LABELS: Record<InstrumentCategory, string> = {
  spectroscopy: '光谱分析',
  microscopy: '显微成像',
  mass_spectrometry: '质谱分析',
  thermal_analysis: '热分析',
  chromatography: '色谱分析',
  mechanical: '力学性能',
};

export const INSTRUMENT_STATUS_LABELS: Record<InstrumentStatus, string> = {
  available: '可用',
  in_use: '使用中',
  maintenance: '维护中',
  offline: '离线',
};

export interface Instrument {
  id: string;
  name: string;
  model: string;
  location: string;
  rate: number;
  admin: string;
  adminId: string;
  status: InstrumentStatus;
  category: InstrumentCategory;
  specifications: string;
  image?: string;
  createdAt: string;
  updatedAt?: string;
  description?: string;
}

export interface TimeSlot {
  start: string;
  end: string;
  available: boolean;
}
