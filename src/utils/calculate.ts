export const calcDuration = (startTime: string, endTime: string): number => {
  const start = new Date(startTime).getTime();
  const end = new Date(endTime).getTime();
  if (isNaN(start) || isNaN(end) || end <= start) return 0;
  return (end - start) / (1000 * 60 * 60);
};

export const calcReservationCost = (rate: number, startTime: string, endTime: string): number => {
  if (!rate || rate <= 0) return 0;
  const duration = calcDuration(startTime, endTime);
  return Math.round(rate * duration * 100) / 100;
};

export const recommendTimeSlots = (
  existingReservations: { startTime: string; endTime: string; status: string }[],
  date: string,
  availableHours: { start: number; end: number } = { start: 8, end: 22 }
): { start: string; end: string; available: boolean }[] => {
  const slots: { start: string; end: string; available: boolean }[] = [];
  const targetDate = date.split('T')[0];

  const dayReservations = existingReservations.filter(r => {
    if (r.status === 'cancelled' || r.status === 'rejected') return false;
    return r.startTime.startsWith(targetDate);
  });

  const occupied: { start: number; end: number }[] = dayReservations.map(r => ({
    start: new Date(r.startTime).getHours(),
    end: Math.ceil(new Date(r.endTime).getMinutes() / 60) + new Date(r.endTime).getHours(),
  }));

  for (let h = availableHours.start; h < availableHours.end; h++) {
    const startStr = targetDate + 'T' + String(h).padStart(2, '0') + ':00:00.000Z';
    const endStr = targetDate + 'T' + String(h + 1).padStart(2, '0') + ':00:00.000Z';
    const isAvailable = !occupied.some(o => h < o.end && h + 1 > o.start);
    slots.push({ start: startStr, end: endStr, available: isAvailable });
  }

  return slots;
};

export const calculateAverage = (values: number[]): number => {
  if (!values || values.length === 0) return 0;
  return values.reduce((sum, v) => sum + (v || 0), 0) / values.length;
};

export const calculateSum = (values: number[]): number => {
  if (!values || values.length === 0) return 0;
  return values.reduce((sum, v) => sum + (v || 0), 0);
};

export const calculateMax = (values: number[]): number => {
  if (!values || values.length === 0) return 0;
  return Math.max(...values.filter(v => v !== null && v !== undefined && !isNaN(v)));
};

export const calculateMin = (values: number[]): number => {
  if (!values || values.length === 0) return 0;
  return Math.min(...values.filter(v => v !== null && v !== undefined && !isNaN(v)));
};

export const calculateYoY = (currentValue: number, lastYearValue: number): number => {
  if (!lastYearValue || lastYearValue === 0) return 0;
  return ((currentValue - lastYearValue) / lastYearValue) * 100;
};

export const calculateMoM = (currentValue: number, lastMonthValue: number): number => {
  if (!lastMonthValue || lastMonthValue === 0) return 0;
  return ((currentValue - lastMonthValue) / lastMonthValue) * 100;
};
