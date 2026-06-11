import type { Notification } from '../types';

export const mockNotifications: Notification[] = [
  {
    "id": "n001",
    "type": "reservation_approved",
    "title": "预约审批通过",
    "content": "您预约的扫描电子显微镜(SU8010)使用时段(6月11日 14:00-17:00)已获批准，请准时到达B栋201显微成像室。",
    "userId": "u005",
    "read": false,
    "createdAt": "2024-06-10T15:30:00.000Z",
    "relatedId": "r002"
  },
  {
    "id": "n002",
    "type": "reservation_reminder",
    "title": "预约使用提醒",
    "content": "您预约的液质联用仪(LCMS-8060NX)将于今日08:00开始使用，请提前做好样品准备。",
    "userId": "u003",
    "read": false,
    "createdAt": "2024-06-10T07:00:00.000Z",
    "relatedId": "r003"
  },
  {
    "id": "n003",
    "type": "reservation_rejected",
    "title": "预约被驳回",
    "content": "您预约的气质联用仪(GCMS-QP2020 NX)使用申请被驳回，原因：该时段仪器已安排定期维护，请选择其他时段。",
    "userId": "u007",
    "read": true,
    "createdAt": "2024-06-08T15:00:00.000Z",
    "relatedId": "r008"
  },
  {
    "id": "n004",
    "type": "instrument_maintenance",
    "title": "仪器维护通知",
    "content": "原子力显微镜(Dimension Icon)将于6月12日至6月14日进行年度校准维护，期间暂停预约服务。",
    "userId": "u003",
    "read": false,
    "createdAt": "2024-06-09T10:00:00.000Z",
    "relatedId": "i004"
  },
  {
    "id": "n005",
    "type": "system",
    "title": "系统维护通知",
    "content": "平台将于6月15日 22:00-次日02:00进行系统升级维护，届时将暂停在线预约功能，请提前安排。",
    "userId": "u001",
    "read": false,
    "createdAt": "2024-06-10T09:00:00.000Z"
  },
  {
    "id": "n006",
    "type": "reservation_approved",
    "title": "预约审批通过",
    "content": "您预约的热重分析仪(TGA 550)使用时段(6月11日 13:00-15:00)已获批准，请准时到达D栋402热分析室。",
    "userId": "u004",
    "read": true,
    "createdAt": "2024-06-10T10:30:00.000Z",
    "relatedId": "r010"
  },
  {
    "id": "n007",
    "type": "instrument_maintenance",
    "title": "仪器恢复可用通知",
    "content": "气相色谱仪(GC-2030)已完成维修，将于6月12日恢复预约服务。",
    "userId": "u006",
    "read": true,
    "createdAt": "2024-06-08T16:00:00.000Z",
    "relatedId": "i010"
  },
  {
    "id": "n008",
    "type": "reservation_reminder",
    "title": "预约即将开始",
    "content": "您预约的差示扫描量热仪(DSC 250)将于1小时后开始使用，请携带样品前往D栋401热分析室。",
    "userId": "u005",
    "read": false,
    "createdAt": "2024-06-10T13:00:00.000Z",
    "relatedId": "r005"
  }
];

export const getNotificationsByUserId = (userId: string): Notification[] => {
  return mockNotifications.filter(n => n.userId === userId);
};

export const getUnreadCount = (userId: string): number => {
  return mockNotifications.filter(n => n.userId === userId && !n.read).length;
};
