import type { User } from '../types';

export const mockUsers: User[] = [
  {
    "id": "u001",
    "name": "系统管理员",
    "username": "admin",
    "password": "123456",
    "role": "admin",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
    "phone": "13800000001",
    "email": "admin@labshare.cn",
    "department": "平台管理中心",
    "createdAt": "2023-01-15T09:00:00.000Z",
    "lastLoginAt": "2024-06-10T08:30:00.000Z",
    "status": "active"
  },
  {
    "id": "u002",
    "name": "李明华",
    "username": "manager",
    "password": "123456",
    "role": "manager",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=manager",
    "phone": "13800000002",
    "email": "limh@labshare.cn",
    "department": "设备管理部",
    "instrumentIds": [
      "i001",
      "i002",
      "i003",
      "i004",
      "i005",
      "i006"
    ],
    "createdAt": "2023-03-20T10:00:00.000Z",
    "lastLoginAt": "2024-06-09T14:20:00.000Z",
    "status": "active"
  },
  {
    "id": "u003",
    "name": "王志强",
    "username": "researcher",
    "password": "123456",
    "role": "researcher",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=researcher",
    "phone": "13800000003",
    "email": "wangzq@labshare.cn",
    "department": "材料科学实验室",
    "createdAt": "2023-05-10T11:00:00.000Z",
    "lastLoginAt": "2024-06-10T07:45:00.000Z",
    "status": "active"
  },
  {
    "id": "u004",
    "name": "陈晓东",
    "username": "technician",
    "password": "123456",
    "role": "technician",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=technician",
    "phone": "13800000004",
    "email": "chenxd@labshare.cn",
    "department": "化学分析中心",
    "createdAt": "2023-06-15T14:00:00.000Z",
    "lastLoginAt": "2024-06-10T09:10:00.000Z",
    "status": "active"
  },
  {
    "id": "u005",
    "name": "赵雅琴",
    "username": "researcher2",
    "password": "123456",
    "role": "researcher",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=researcher2",
    "phone": "13800000005",
    "email": "zhaoyq@labshare.cn",
    "department": "生命科学学院",
    "createdAt": "2023-08-22T09:30:00.000Z",
    "lastLoginAt": "2024-06-08T16:30:00.000Z",
    "status": "active"
  },
  {
    "id": "u006",
    "name": "刘建国",
    "username": "manager2",
    "password": "123456",
    "role": "manager",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=manager2",
    "phone": "13800000006",
    "email": "liujg@labshare.cn",
    "department": "物理实验中心",
    "instrumentIds": [
      "i007",
      "i008",
      "i009",
      "i010"
    ],
    "createdAt": "2023-04-10T10:00:00.000Z",
    "lastLoginAt": "2024-06-08T16:30:00.000Z",
    "status": "active"
  },
  {
    "id": "u007",
    "name": "张丽萍",
    "username": "technician2",
    "password": "123456",
    "role": "technician",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=technician2",
    "phone": "13800000007",
    "email": "zhanglp@labshare.cn",
    "department": "环境监测站",
    "createdAt": "2023-09-05T08:00:00.000Z",
    "lastLoginAt": "2024-06-10T10:00:00.000Z",
    "status": "active"
  }
];

export const getUserByUsername = (username: string): User | undefined => {
  return mockUsers.find(u => u.username === username);
};

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(u => u.id === id);
};
