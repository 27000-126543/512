import { Router, type Request, type Response } from 'express';
import { mockUsers } from '../../src/mock/users';
import type { User, UserRole } from '../../shared/types';

const router = Router();

interface CreateUserRequest {
  name: string;
  username: string;
  password: string;
  role: UserRole;
  phone?: string;
  email?: string;
  region?: string;
  plantIds?: string[];
  status?: 'active' | 'inactive';
}

interface UpdateUserRequest {
  name?: string;
  role?: UserRole;
  phone?: string;
  email?: string;
  region?: string;
  plantIds?: string[];
  status?: 'active' | 'inactive';
}

router.get('/', (req: Request, res: Response): void => {
  const users: Omit<User, 'password'>[] = mockUsers.map(({ password, ...rest }) => rest);
  res.json({
    success: true,
    data: users,
  });
});

router.post('/', (req: Request, res: Response): void => {
  const body = req.body as CreateUserRequest;
  const { name, username, password, role } = body;

  if (!name || !username || !password || !role) {
    res.status(400).json({
      success: false,
      error: '缺少必要字段',
    });
    return;
  }

  const existing = mockUsers.find(u => u.username === username);
  if (existing) {
    res.status(400).json({
      success: false,
      error: '用户名已存在',
    });
    return;
  }

  const newId = `u${String(mockUsers.length + 1).padStart(3, '0')}`;
  const newUser: User = {
    id: newId,
    name,
    username,
    password,
    role,
    phone: body.phone,
    email: body.email,
    region: body.region,
    plantIds: body.plantIds,
    status: body.status || 'active',
    createdAt: new Date().toISOString(),
  };

  mockUsers.push(newUser);

  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({
    success: true,
    data: userWithoutPassword,
  });
});

router.put('/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const body = req.body as UpdateUserRequest;

  const index = mockUsers.findIndex(u => u.id === id);
  if (index === -1) {
    res.status(404).json({
      success: false,
      error: '用户不存在',
    });
    return;
  }

  const updated: User = {
    ...mockUsers[index],
    ...body,
  };

  mockUsers[index] = updated;

  const { password, ...userWithoutPassword } = updated;
  res.json({
    success: true,
    data: userWithoutPassword,
  });
});

router.delete('/:id', (req: Request, res: Response): void => {
  const { id } = req.params;

  const index = mockUsers.findIndex(u => u.id === id);
  if (index === -1) {
    res.status(404).json({
      success: false,
      error: '用户不存在',
    });
    return;
  }

  mockUsers.splice(index, 1);

  res.json({
    success: true,
    message: '用户已删除',
  });
});

export default router;
