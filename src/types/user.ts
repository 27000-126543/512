export type UserRole = 'admin' | 'manager' | 'researcher' | 'technician';

export interface User {
  id: string;
  name: string;
  username: string;
  password: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  email?: string;
  department?: string;
  instrumentIds?: string[];
  createdAt: string;
  lastLoginAt?: string;
  status: 'active' | 'inactive';
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: Omit<User, 'password'>;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: '平台管理员',
  manager: '设备管理员',
  researcher: '研究人员',
  technician: '实验技术员',
};

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: ['workspace', 'reservation', 'instruments', 'notifications', 'statistics', 'admin'],
  manager: ['workspace', 'reservation', 'instruments', 'notifications', 'statistics'],
  researcher: ['workspace', 'reservation', 'instruments', 'notifications'],
  technician: ['workspace', 'reservation', 'notifications'],
};
