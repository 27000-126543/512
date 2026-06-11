import type { Plant, StringData, StringHistoryData } from '../types';

const generateStringHistory = (plantId: string, stringIndex: number): StringHistoryData[] => {
  const history: StringHistoryData[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    for (let hour = 6; hour <= 18; hour += 2) {
      const time = new Date(date);
      time.setHours(hour, 0, 0, 0);
      const basePower = 80 + Math.random() * 120;
      const tempFactor = Math.sin(((hour - 6) / 12) * Math.PI);
      history.push({
        time: time.toISOString(),
        power: Number((basePower * tempFactor * (0.9 + Math.random() * 0.2)).toFixed(2)),
        temp: Number((25 + tempFactor * 20 + (Math.random() - 0.5) * 5).toFixed(1)),
      });
    }
  }
  return history;
};

const generateStrings = (plantId: string, count: number): StringData[] => {
  const strings: StringData[] = [];
  for (let i = 0; i < count; i++) {
    const statusRand = Math.random();
    const status = statusRand > 0.9 ? 'fault' : statusRand > 0.75 ? 'warning' : 'normal';
    const baseEfficiency = status === 'normal' ? 0.85 : status === 'warning' ? 0.72 : 0.55;
    strings.push({
      id: `${plantId}-s${String(i + 1).padStart(3, '0')}`,
      plantId,
      name: `组串${String(i + 1).padStart(2, '0')}`,
      power: Number((status === 'fault' ? 20 + Math.random() * 50 : 100 + Math.random() * 80).toFixed(2)),
      temperature: Number((30 + Math.random() * 20).toFixed(1)),
      efficiency: Number((baseEfficiency + Math.random() * 0.1).toFixed(3)),
      status,
      history7d: generateStringHistory(plantId, i),
    });
  }
  return strings;
};

const plantConfigs = [
  { id: 'p001', name: '江苏苏州光伏电站', province: '江苏', city: '苏州', capacity: 50 },
  { id: 'p002', name: '江苏无锡光伏电站', province: '江苏', city: '无锡', capacity: 40 },
  { id: 'p003', name: '浙江杭州光伏电站', province: '浙江', city: '杭州', capacity: 60 },
  { id: 'p004', name: '浙江宁波光伏电站', province: '浙江', city: '宁波', capacity: 45 },
  { id: 'p005', name: '上海浦东光伏电站', province: '上海', city: '浦东', capacity: 30 },
  { id: 'p006', name: '安徽合肥光伏电站', province: '安徽', city: '合肥', capacity: 55 },
  { id: 'p007', name: '广东深圳光伏电站', province: '广东', city: '深圳', capacity: 35 },
  { id: 'p008', name: '广东广州光伏电站', province: '广东', city: '广州', capacity: 48 },
  { id: 'p009', name: '福建厦门光伏电站', province: '福建', city: '厦门', capacity: 42 },
  { id: 'p010', name: '山东济南光伏电站', province: '山东', city: '济南', capacity: 58 },
  { id: 'p011', name: '山东青岛光伏电站', province: '山东', city: '青岛', capacity: 38 },
  { id: 'p012', name: '河北石家庄光伏电站', province: '河北', city: '石家庄', capacity: 52 },
  { id: 'p013', name: '北京延庆光伏电站', province: '北京', city: '延庆', capacity: 25 },
  { id: 'p014', name: '天津滨海光伏电站', province: '天津', city: '滨海', capacity: 33 },
  { id: 'p015', name: '陕西西安光伏电站', province: '陕西', city: '西安', capacity: 47 },
  { id: 'p016', name: '甘肃酒泉光伏电站', province: '甘肃', city: '酒泉', capacity: 80 },
  { id: 'p017', name: '青海西宁光伏电站', province: '青海', city: '西宁', capacity: 90 },
  { id: 'p018', name: '新疆乌鲁木齐光伏电站', province: '新疆', city: '乌鲁木齐', capacity: 100 },
  { id: 'p019', name: '内蒙古呼和浩特光伏电站', province: '内蒙古', city: '呼和浩特', capacity: 75 },
  { id: 'p020', name: '宁夏银川光伏电站', province: '宁夏', city: '银川', capacity: 65 },
  { id: 'p021', name: '四川成都光伏电站', province: '四川', city: '成都', capacity: 36 },
  { id: 'p022', name: '云南昆明光伏电站', province: '云南', city: '昆明', capacity: 55 },
  { id: 'p023', name: '贵州贵阳光伏电站', province: '贵州', city: '贵阳', capacity: 28 },
  { id: 'p024', name: '湖北武汉光伏电站', province: '湖北', city: '武汉', capacity: 44 },
];

export const mockPlants: Plant[] = plantConfigs.map(config => {
  const strings = generateStrings(config.id, Math.floor(config.capacity / 5) + 10);
  const normalStrings = strings.filter(s => s.status === 'normal').length;
  const warningStrings = strings.filter(s => s.status === 'warning').length;
  const faultStrings = strings.filter(s => s.status === 'fault').length;
  
  const avgEfficiency = strings.reduce((sum, s) => sum + s.efficiency, 0) / strings.length;
  const totalPower = strings.reduce((sum, s) => sum + s.power, 0) / 1000;
  const irradiance = 600 + Math.random() * 400;
  const pr = Number((avgEfficiency * (1000 / irradiance) * 1.1).toFixed(3));
  
  let status: 'normal' | 'warning' | 'fault' = 'normal';
  if (faultStrings > 0 || avgEfficiency < 0.7) status = 'fault';
  else if (warningStrings > 2 || avgEfficiency < 0.8) status = 'warning';

  return {
    ...config,
    address: `${config.city}市工业园区`,
    currentPower: Number(totalPower.toFixed(2)),
    todayGeneration: Number((totalPower * (5 + Math.random() * 3)).toFixed(2)),
    totalGeneration: Number((totalPower * (5 + Math.random() * 3) * 300).toFixed(0)),
    efficiency: Number(avgEfficiency.toFixed(3)),
    pr,
    temperature: Number((35 + Math.random() * 10).toFixed(1)),
    irradiance: Number(irradiance.toFixed(0)),
    status,
    strings,
    commissioningDate: `202${1 + Math.floor(Math.random() * 3)}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-15`,
    managerName: ['李明华', '赵伟', '刘芳'][Math.floor(Math.random() * 3)],
  };
});

export const getPlantById = (id: string): Plant | undefined => {
  return mockPlants.find(p => p.id === id);
};

export const getPlantsByProvince = (province: string): Plant[] => {
  if (province === '全国') return mockPlants;
  return mockPlants.filter(p => p.province === province);
};

export const getPlantSummary = (province: string = '全国') => {
  const plants = getPlantsByProvince(province);
  return {
    totalCapacity: Number(plants.reduce((sum, p) => sum + p.capacity, 0).toFixed(2)),
    todayGeneration: Number(plants.reduce((sum, p) => sum + p.todayGeneration, 0).toFixed(2)),
    currentPower: Number(plants.reduce((sum, p) => sum + p.currentPower, 0).toFixed(2)),
    averagePR: Number((plants.reduce((sum, p) => sum + p.pr, 0) / plants.length).toFixed(3)),
    plantCount: plants.length,
    normalCount: plants.filter(p => p.status === 'normal').length,
    warningCount: plants.filter(p => p.status === 'warning').length,
    faultCount: plants.filter(p => p.status === 'fault').length,
  };
};

export const getPlantRanking = (type: 'pr' | 'efficiency' = 'pr', order: 'desc' | 'asc' = 'desc') => {
  const plants = [...mockPlants].sort((a, b) => {
    const aVal = type === 'pr' ? a.pr : a.efficiency;
    const bVal = type === 'pr' ? b.pr : b.efficiency;
    return order === 'desc' ? bVal - aVal : aVal - bVal;
  });
  return plants.map((p, i) => ({
    rank: i + 1,
    plantId: p.id,
    plantName: p.name,
    province: p.province,
    value: type === 'pr' ? p.pr : p.efficiency,
    trend: Number(((Math.random() - 0.5) * 0.1).toFixed(4)),
  }));
};
