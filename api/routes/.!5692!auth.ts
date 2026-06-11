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
    res.status(400).json({ success: false, error: '简放的用扈并' })
    return
  }
  const existing = getUserByUsername(username)
  if (existing) {
