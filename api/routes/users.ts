import { Router, type Request, type Response } from 'express'
import { mockUsers, getUserById, getUserByUsername } from '../../src/mock/users'
import type { User, UserRole } from '../../shared/types'

const router = Router()

router.get('/', async (req: Request, res: Response): Promise<void> => {
  const { role, status } = req.query as { role?: UserRole; status?: string }
  let result = mockUsers.map(({ password: _, ...rest }) => rest)
  if (role) { result = result.filter(u => u.role === role) }
  if (status) { result = result.filter(u => u.status === status) }
  res.json({ success: true, data: result })
})

router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  const user = getUserById(req.params.id)
  if (!user) { res.status(404).json({ success: false, error: '未找到该用户' }); return }
  const { password: _, ...userWithoutPassword } = user
  res.json({ success: true, data: userWithoutPassword })
})

router.post('/', async (req: Request, res: Response): Promise<void> => {
  const { name, username, password, role, department, email, phone } = req.body as {
    name: string; username: string; password: string; role: UserRole
    department?: string; email?: string; phone?: string
  }
  if (!name || !username || !password || !role) { res.status(400).json({ success: false, error: '缺少必要字段' }); return }
  const existing = getUserByUsername(username)
  if (existing) { res.status(400).json({ success: false, error: '用户名已存在' }); return }
  const newId = `String(mockUsers.length + 1).padStart(3, '0')`
  const newUser: User = { id: newId, name, username, password, role,
    department: department || '', email: email || '', phone: phone || '',
    status: 'active', createdAt: new Date().toISOString() }
  mockUsers.push(newUser)
  const { password: _, ...userWithoutPassword } = newUser
  res.status(201).json({ success: true, data: userWithoutPassword })
})

router.put('/:id', async (req: Request, res: Response): Promise<void> => {
  const index = mockUsers.findIndex(u => u.id === req.params.id)
  if (index === -1) { res.status(404).json({ success: false, error: '未找到该用户' }); return }
  const updated = { ...mockUsers[index], ...req.body, id: mockUsers[index].id, updatedAt: new Date().toISOString() }
  mockUsers[index] = updated
  const { password: _, ...userWithoutPassword } = updated
  res.json({ success: true, data: userWithoutPassword })
})

router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  const index = mockUsers.findIndex(u => u.id === req.params.id)
  if (index === -1) { res.status(404).json({ success: false, error: '未找到该用户' }); return }
  mockUsers.splice(index, 1)
  res.json({ success: true, message: '用户已删除' })
})

export default router