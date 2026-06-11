import { Router, type Request, type Response } from 'express'
import { mockUsers, getUserByUsername } from '../../src/mock/users'
import type { User, UserRole } from '../../shared/types'

const router = Router()

const VALID_ROLES: UserRole[] = ['admin', 'manager', 'researcher', 'technician']
router.post('/register', async (req: Request, res: Response): Promise<void> => {
  const { name, username, password, role } = req.body as {
    name: string
    username: string
    password: string
    role: UserRole
  }

  if (!name || !username || !password || !role) {
    res.status(400).json({ success: false, error: '缺少必要字段' })
    return
  }

  if (!VALID_ROLES.includes(role)) {
    res.status(400).json({ success: false, error: '无效的用户角色' })
    return
  }
  const existing = getUserByUsername(username)
  if (existing) {
    res.status(400).json({ success: false, error: '用户名已存在' })
    return
  }

  const newId = `String(mockUsers.length + 1).padStart(3, '0')`
  const newUser: User = {
    id: newId, name, username, password, role,
    status: 'active',
    createdAt: new Date().toISOString(),
  }

  mockUsers.push(newUser)

  const { password: _, ...userWithoutPassword } = newUser
  res.status(201).json({
    success: true,
    data: {
      token: `mock-jwt-${newId}-${Date.now()}`,
      user: userWithoutPassword,
    },
  })
})
router.post('/login', async (req: Request, res: Response): Promise<void> => {
  const { username, password } = req.body as { username: string; password: string }

  if (!username || !password) {
    res.status(400).json({ success: false, error: '请输入用户名和密码' })
    return
  }

  const user = getUserByUsername(username)
  if (!user || user.password !== password) {
    res.status(401).json({ success: false, error: '用户名或密码错误' })
    return
  }

  if (user.status === 'inactive') {
    res.status(403).json({ success: false, error: '账号已被禁用' })
    return
  }

  user.lastLoginAt = new Date().toISOString()

  const { password: _, ...userWithoutPassword } = user
  res.json({
    success: true,
    data: {
      token: `mock-jwt-${user.id}-${Date.now()}`,
      user: userWithoutPassword,
    },
  })
})

router.post('/logout', async (req: Request, res: Response): Promise<void> => {
  res.json({ success: true, message: '已退出登录' })
})

export default router
