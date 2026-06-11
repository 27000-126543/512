export const formatCost = (value: number): string => {
  if (value === null || value === undefined || isNaN(value)) return '--';
  return '¥' + value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export const formatDuration = (hours: number): string => {
  if (hours === null || hours === undefined || isNaN(hours)) return '--';
  if (hours < 1) return Math.round(hours * 60) + '分钟';
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (m === 0) return h + '小时';
  return h + '小时' + m + '分钟';
};

export const formatPercentage = (value: number, decimals: number = 2): string => {
  if (value === null || value === undefined || isNaN(value)) return '--';
  return value.toFixed(decimals) + '%';
};

export const formatNumber = (value: number, decimals: number = 2): string => {
  if (value === null || value === undefined || isNaN(value)) return '--';
  return value.toFixed(decimals);
};

export const formatTrend = (value: number): string => {
  if (value === null || value === undefined || isNaN(value)) return '--';
  const sign = value > 0 ? '+' : '';
  return sign + (value * 100).toFixed(2) + '%';
};

export const formatLargeNumber = (value: number): string => {
  if (value === null || value === undefined || isNaN(value)) return '--';
  if (value >= 10000) {
    return (value / 10000).toFixed(2) + '万';
  }
  return value.toFixed(0);
};

export const formatCurrency = (value: number, unit: string = '元'): string => {
  if (value === null || value === undefined || isNaN(value)) return '--';
  return value.toLocaleString('zh-CN', { maximumFractionDigits: 2 }) + ' ' + unit;
};
