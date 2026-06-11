import { Router, type Request, type Response } from 'express'
import { mockNotifications } from '../../src/mock/notifications'
import type { Notification } from '../../shared/types'

const router = Router()

router.get('/unread-count', async (req: Request, res: Response): Promise<void> => {
  const { userId } = req.query as { userId: string }
  if (!userId) { res.status(400).json({ success: false, error: '缺少userId参数' }); return }
  const count = mockNotifications.filter(n => n.userId === userId && !n.read).length
  res.json({ success: true, data: { count } })
})

router.get('/', async (req: Request, res: Response): Promise<void> => {
  const { userId, read } = req.query as { userId?: string; read?: string }
  let result = [...mockNotifications]
  if (userId) { result = result.filter(n => n.userId === userId) }
  if (read !== undefined) { const isRead = read === 'true'; result = result.filter(n => n.read === isRead) }
  res.json({ success: true, data: result })
})

router.put('/read-all', async (req: Request, res: Response): Promise<void> => {
  const { userId } = req.body as { userId: string }
  if (!userId) { res.status(400).json({ success: false, error: '缺少userId参数' }); return }
  let count = 0
  for (const n of mockNotifications) { if (n.userId === userId && !n.read) { n.read = true; count++ } }
  res.json({ success: true, data: { count } })
})

router.put('/:id/read', async (req: Request, res: Response): Promise<void> => {
  const notification = mockNotifications.find(n => n.id === req.params.id)
  if (!notification) { res.status(404).json({ success: false, error: '未找到该通知' }); return }
  notification.read = true
  res.json({ success: true, data: notification })
})

export default router