import type { Alert, AlertApproval } from '../types';

const createApprovals = (currentStep: number, approved: boolean = true): AlertApproval[] => {
  const roles = ['leader', 'manager', 'director'];
  const names = ['王志强', '李明华', '张建国'];
  const approvals: AlertApproval[] = [];
  
  for (let i = 0; i < 3; i++) {
    const step = i as 0 | 1 | 2;
    if (step < currentStep) {
      const date = new Date();
      date.setHours(date.getHours() - (currentStep - step) * 4);
      approvals.push({
        step,
        role: roles[i],
        userId: `u00${i + 3}`,
        userName: names[i],
        approved: true,
        comment: i === 0 ? '已确认故障，需要检修' : i === 1 ? '复核通过，情况属实' : '批准执行检修方案',
        approvedAt: date.toISOString(),
      });
    } else if (step === currentStep) {
      approvals.push({
        step,
        role: roles[i],
      });
    } else {
      approvals.push({
        step,
        role: roles[i],
      });
    }
  }
  return approvals;
};

export const mockAlerts: Alert[] = [
  {
    id: 'a001',
    plantId: 'p001',
    plantName: '江苏苏州光伏电站',
    level: 2,
    type: 'efficiency',
    triggerValue: 0.68,
    threshold: 0.75,
    status: 'processing',
    createdAt: new Date(Date.now() - 60 * 60 * 1000 * 52).toISOString(),
    escalatedAt: new Date(Date.now() - 60 * 60 * 1000 * 4).toISOString(),
    currentStep: 1,
    approvals: createApprovals(1),
    description: '连续3天日发电效率低于0.75阈值，48小时内未恢复，已自动升级为二级预警',
    suggestion: '建议检查组件表面清洁度，排查逆变器运行状态，必要时安排现场检修',
    affectedStrings: ['p001-s003', 'p001-s007', 'p001-s012', 'p001-s015'],
  },
  {
    id: 'a002',
    plantId: 'p016',
    plantName: '甘肃酒泉光伏电站',
    level: 2,
    type: 'fault',
    triggerValue: 0.085,
    threshold: 0.05,
    status: 'processing',
    createdAt: new Date(Date.now() - 60 * 60 * 1000 * 60).toISOString(),
    escalatedAt: new Date(Date.now() - 60 * 60 * 1000 * 10).toISOString(),
    currentStep: 2,
    approvals: createApprovals(2),
    description: '组串故障率达8.5%，超过5%阈值，且48小时内未改善',
    suggestion: '建议更换故障组串的逆变器模块，检查直流线缆连接情况',
    affectedStrings: ['p016-s002', 'p016-s005', 'p016-s008', 'p016-s011', 'p016-s019'],
  },
  {
    id: 'a003',
    plantId: 'p007',
    plantName: '广东深圳光伏电站',
    level: 1,
    type: 'efficiency',
    triggerValue: 0.71,
    threshold: 0.75,
    status: 'pending',
    createdAt: new Date(Date.now() - 60 * 60 * 1000 * 20).toISOString(),
    currentStep: 0,
    approvals: createApprovals(0),
    description: '连续3天日发电效率低于0.75阈值',
    suggestion: '建议先检查当地天气情况，如排除天气因素则安排现场检查',
    affectedStrings: ['p007-s004', 'p007-s009'],
  },
  {
    id: 'a004',
    plantId: 'p018',
    plantName: '新疆乌鲁木齐光伏电站',
    level: 1,
    type: 'fault',
    triggerValue: 0.062,
    threshold: 0.05,
    status: 'pending',
    createdAt: new Date(Date.now() - 60 * 60 * 1000 * 12).toISOString(),
    currentStep: 0,
    approvals: createApprovals(0),
    description: '组串故障率达6.2%，超过5%阈值',
    suggestion: '建议运维调度员优先处理，排查组串故障原因',
    affectedStrings: ['p018-s001', 'p018-s006', 'p018-s014'],
  },
  {
    id: 'a005',
    plantId: 'p003',
    plantName: '浙江杭州光伏电站',
    level: 2,
    type: 'efficiency',
    triggerValue: 0.65,
    threshold: 0.75,
    status: 'approved',
    createdAt: new Date(Date.now() - 60 * 60 * 1000 * 80).toISOString(),
    escalatedAt: new Date(Date.now() - 60 * 60 * 1000 * 30).toISOString(),
    currentStep: 3,
    approvals: [
      { step: 0, role: 'leader', userId: 'u003', userName: '王志强', approved: true, comment: '确认需要清洗组件', approvedAt: new Date(Date.now() - 60 * 60 * 1000 * 28).toISOString() },
      { step: 1, role: 'manager', userId: 'u002', userName: '李明华', approved: true, comment: '同意安排清洗作业', approvedAt: new Date(Date.now() - 60 * 60 * 1000 * 24).toISOString() },
      { step: 2, role: 'director', userId: 'u001', userName: '张建国', approved: true, comment: '批准执行', approvedAt: new Date(Date.now() - 60 * 60 * 1000 * 20).toISOString() },
    ],
    description: '连续3天日发电效率低于0.75阈值，已升级为二级预警并完成审批',
    suggestion: '已批准组件清洗方案，预计2天内完成作业',
    affectedStrings: ['p003-s002', 'p003-s005', 'p003-s008', 'p003-s010', 'p003-s013'],
  },
  {
    id: 'a006',
    plantId: 'p010',
    plantName: '山东济南光伏电站',
    level: 1,
    type: 'fault',
    triggerValue: 0.055,
    threshold: 0.05,
    status: 'resolved',
    createdAt: new Date(Date.now() - 60 * 60 * 1000 * 120).toISOString(),
    resolvedAt: new Date(Date.now() - 60 * 60 * 1000 * 72).toISOString(),
    currentStep: 3,
    approvals: [
      { step: 0, role: 'leader', userId: 'u003', userName: '王志强', approved: true, comment: '发现接线松动，已处理', approvedAt: new Date(Date.now() - 60 * 60 * 1000 * 100).toISOString() },
      { step: 1, role: 'manager', userId: 'u002', userName: '李明华', approved: true, comment: '复核解决', approvedAt: new Date(Date.now() - 60 * 60 * 1000 * 85).toISOString() },
      { step: 2, role: 'director', userId: 'u001', userName: '张建国', approved: true, comment: '确认关闭', approvedAt: new Date(Date.now() - 60 * 60 * 1000 * 72).toISOString() },
    ],
    description: '组串故障率达5.5%，已处理完毕',
    suggestion: '已解决：紧固松动的直流接线端子',
    affectedStrings: ['p010-s003', 'p010-s007'],
  },
  {
    id: 'a007',
    plantId: 'p012',
    plantName: '河北石家庄光伏电站',
    level: 1,
    type: 'efficiency',
    triggerValue: 0.73,
    threshold: 0.75,
    status: 'pending',
    createdAt: new Date(Date.now() - 60 * 60 * 1000 * 8).toISOString(),
    currentStep: 0,
    approvals: createApprovals(0),
    description: '连续3天日发电效率略低于0.75阈值',
    suggestion: '建议持续监控，如效率继续下降则触发升级',
    affectedStrings: [],
  },
  {
    id: 'a008',
    plantId: 'p020',
    plantName: '宁夏银川光伏电站',
    level: 2,
    type: 'fault',
    triggerValue: 0.092,
    threshold: 0.05,
    status: 'rejected',
    createdAt: new Date(Date.now() - 60 * 60 * 1000 * 100).toISOString(),
    escalatedAt: new Date(Date.now() - 60 * 60 * 1000 * 50).toISOString(),
    currentStep: 1,
    approvals: [
      { step: 0, role: 'leader', userId: 'u003', userName: '王志强', approved: true, comment: '需要检修', approvedAt: new Date(Date.now() - 60 * 60 * 1000 * 48).toISOString() },
      { step: 1, role: 'manager', userId: 'u002', userName: '李明华', approved: false, comment: '经核实为沙尘暴天气导致的临时故障，无需大规模检修', approvedAt: new Date(Date.now() - 60 * 60 * 1000 * 36).toISOString() },
      { step: 2, role: 'director' },
    ],
    description: '沙尘暴天气导致组串临时故障，已被驳回检修申请',
    suggestion: '待天气好转后自然恢复，建议持续监控',
    affectedStrings: ['p020-s004', 'p020-s008', 'p020-s012', 'p020-s016', 'p020-s018'],
  },
];

export const getAlertById = (id: string): Alert | undefined => {
  return mockAlerts.find(a => a.id === id);
};

export const getAlertsByPlantId = (plantId: string): Alert[] => {
  return mockAlerts.filter(a => a.plantId === plantId);
};

export const filterAlerts = (params: { status?: string; level?: number; keyword?: string }): Alert[] => {
  return mockAlerts.filter(alert => {
    if (params.status && alert.status !== params.status) return false;
    if (params.level && alert.level !== params.level) return false;
    if (params.keyword) {
      const kw = params.keyword.toLowerCase();
      return alert.plantName.toLowerCase().includes(kw) ||
             (alert.description?.toLowerCase().includes(kw) ?? false);
    }
    return true;
  });
};
