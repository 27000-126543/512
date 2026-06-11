import type { Reservation } from '../types';

export const mockReservations: Reservation[] = [
  {
    "id": "r001",
    "instrumentId": "i001",
    "instrumentName": "紫外分光光度计",
    "instrumentModel": "UV-2600i",
    "userId": "u003",
    "userName": "王志强",
    "startTime": "2024-06-11T09:00:00.000Z",
    "endTime": "2024-06-11T12:00:00.000Z",
    "duration": 3,
    "cost": 240,
    "status": "pending",
    "purpose": "纳米材料紫外吸收光谱表征",
    "createdAt": "2024-06-10T14:30:00.000Z"
  },
  {
    "id": "r002",
    "instrumentId": "i003",
    "instrumentName": "扫描电子显微镜",
    "instrumentModel": "SU8010",
    "userId": "u005",
    "userName": "赵雅琴",
    "startTime": "2024-06-11T14:00:00.000Z",
    "endTime": "2024-06-11T17:00:00.000Z",
    "duration": 3,
    "cost": 1050,
    "status": "approved",
    "purpose": "生物膜表面形貌观察",
    "createdAt": "2024-06-09T10:15:00.000Z",
    "approvedAt": "2024-06-09T16:00:00.000Z",
    "approvedBy": "u006"
  },
  {
    "id": "r003",
    "instrumentId": "i005",
    "instrumentName": "液质联用仪",
    "instrumentModel": "LCMS-8060NX",
    "userId": "u003",
    "userName": "王志强",
    "startTime": "2024-06-10T08:00:00.000Z",
    "endTime": "2024-06-10T12:00:00.000Z",
    "duration": 4,
    "cost": 1800,
    "status": "active",
    "purpose": "药物代谢产物定性分析",
    "createdAt": "2024-06-08T09:00:00.000Z",
    "approvedAt": "2024-06-08T11:30:00.000Z",
    "approvedBy": "u002"
  },
  {
    "id": "r004",
    "instrumentId": "i009",
    "instrumentName": "高效液相色谱仪",
    "instrumentModel": "LC-2030C 3D",
    "userId": "u007",
    "userName": "张丽萍",
    "startTime": "2024-06-07T09:00:00.000Z",
    "endTime": "2024-06-07T11:00:00.000Z",
    "duration": 2,
    "cost": 200,
    "status": "completed",
    "purpose": "水质有机污染物检测",
    "createdAt": "2024-06-06T08:00:00.000Z",
    "approvedAt": "2024-06-06T10:00:00.000Z",
    "approvedBy": "u006"
  },
  {
    "id": "r005",
    "instrumentId": "i007",
    "instrumentName": "差示扫描量热仪",
    "instrumentModel": "DSC 250",
    "userId": "u005",
    "userName": "赵雅琴",
    "startTime": "2024-06-10T14:00:00.000Z",
    "endTime": "2024-06-10T16:00:00.000Z",
    "duration": 2,
    "cost": 300,
    "status": "active",
    "purpose": "聚合物玻璃化转变温度测定",
    "createdAt": "2024-06-09T08:00:00.000Z",
    "approvedAt": "2024-06-09T09:00:00.000Z",
    "approvedBy": "u006"
  },
  {
    "id": "r006",
    "instrumentId": "i002",
    "instrumentName": "荧光光谱仪",
    "instrumentModel": "RF-6000",
    "userId": "u004",
    "userName": "陈晓东",
    "startTime": "2024-06-06T10:00:00.000Z",
    "endTime": "2024-06-06T12:00:00.000Z",
    "duration": 2,
    "cost": 240,
    "status": "cancelled",
    "purpose": "荧光探针标记样品检测",
    "createdAt": "2024-06-05T11:00:00.000Z",
    "approvedAt": "2024-06-05T14:00:00.000Z",
    "approvedBy": "u002",
    "cancelledAt": "2024-06-06T08:00:00.000Z",
    "cancelReason": "样品制备未完成，需重新预约"
  },
  {
    "id": "r007",
    "instrumentId": "i012",
    "instrumentName": "纳米压痕仪",
    "instrumentModel": "G200",
    "userId": "u003",
    "userName": "王志强",
    "startTime": "2024-06-05T14:00:00.000Z",
    "endTime": "2024-06-05T17:00:00.000Z",
    "duration": 3,
    "cost": 750,
    "status": "completed",
    "purpose": "薄膜材料硬度和弹性模量测试",
    "createdAt": "2024-06-04T09:30:00.000Z",
    "approvedAt": "2024-06-04T11:00:00.000Z",
    "approvedBy": "u006"
  },
  {
    "id": "r008",
    "instrumentId": "i006",
    "instrumentName": "气质联用仪",
    "instrumentModel": "GCMS-QP2020 NX",
    "userId": "u007",
    "userName": "张丽萍",
    "startTime": "2024-06-09T08:00:00.000Z",
    "endTime": "2024-06-09T11:00:00.000Z",
    "duration": 3,
    "cost": 1140,
    "status": "rejected",
    "purpose": "大气VOCs组分分析",
    "createdAt": "2024-06-08T10:00:00.000Z"
  },
  {
    "id": "r009",
    "instrumentId": "i011",
    "instrumentName": "万能试验机",
    "instrumentModel": "AGS-X 50kN",
    "userId": "u005",
    "userName": "赵雅琴",
    "startTime": "2024-06-12T09:00:00.000Z",
    "endTime": "2024-06-12T11:00:00.000Z",
    "duration": 2,
    "cost": 120,
    "status": "pending",
    "purpose": "水凝胶材料压缩性能测试",
    "createdAt": "2024-06-10T16:00:00.000Z"
  },
  {
    "id": "r010",
    "instrumentId": "i008",
    "instrumentName": "热重分析仪",
    "instrumentModel": "TGA 550",
    "userId": "u004",
    "userName": "陈晓东",
    "startTime": "2024-06-11T13:00:00.000Z",
    "endTime": "2024-06-11T15:00:00.000Z",
    "duration": 2,
    "cost": 260,
    "status": "approved",
    "purpose": "催化剂热稳定性分析",
    "createdAt": "2024-06-10T08:00:00.000Z",
    "approvedAt": "2024-06-10T10:30:00.000Z",
    "approvedBy": "u006"
  }
];

export const getReservationById = (id: string): Reservation | undefined => {
  return mockReservations.find(r => r.id === id);
};

export const getReservationsByUserId = (userId: string): Reservation[] => {
  return mockReservations.filter(r => r.userId === userId);
};

export const getReservationsByInstrumentId = (instrumentId: string): Reservation[] => {
  return mockReservations.filter(r => r.instrumentId === instrumentId);
};
