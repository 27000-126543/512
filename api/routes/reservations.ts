import { Router, type Request, type Response } from 'express'
import { mockReservations } from '../../src/mock/reservations'
import { getInstrumentById } from '../../src/mock/instruments'
import { getUserById } from '../../src/mock/users'
import type { Reservation, ReservationStatus } from '../../shared/types'

const router = Router()

router.get('/', async (req: Request, res: Response): Promise<void> => {
  const { userId, instrumentId, status } = req.query as { userId?: string; instrumentId?: string; status?: ReservationStatus }
  let result = [...mockReservations]
  if (userId) { result = result.filter(r => r.userId === userId) }
  if (instrumentId) { result = result.filter(r => r.instrumentId === instrumentId) }
  if (status) { result = result.filter(r => r.status === status) }
  res.json({ success: true, data: result })
})

router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  const reservation = mockReservations.find(r => r.id === req.params.id)
  if (!reservation) { res.status(404).json({ success: false, error: '未找到该预约' }); return }
  res.json({ success: true, data: reservation })
})

router.post('/', async (req: Request, res: Response): Promise<void> => {
  const { instrumentId, userId, startTime, endTime, purpose } = req.body as { instrumentId: string; userId: string; startTime: string; endTime: string; purpose: string }
  if (!instrumentId || !userId || !startTime || !endTime || !purpose) {
    res.status(400).json({ success: false, error: '缺少必要字段' }); return }
  const instrument = getInstrumentById(instrumentId)
  const user = getUserById(userId)
  if (!instrument) { res.status(400).json({ success: false, error: '仪器不存在' }); return }
  if (!user) { res.status(400).json({ success: false, error: '用户不存在' }); return }
  const start = new Date(startTime)
  const end = new Date(endTime)
  const duration = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60) * 100) / 100
  const cost = Math.round(duration * (instrument?.rate || 0) * 100) / 100
  const newId = `RES-${String(mockReservations.length + 1).padStart(3, '0')}`
  const newReservation: Reservation = { id: newId, instrumentId, instrumentName: instrument?.name || '',
    instrumentModel: instrument?.model || '', userId, userName: user?.name || '',
    startTime, endTime, duration, cost, purpose, status: 'pending',
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  mockReservations.push(newReservation)
  res.status(201).json({ success: true, data: newReservation })
})

router.put('/:id/approve', async (req: Request, res: Response): Promise<void> => {
  const reservation = mockReservations.find(r => r.id === req.params.id)
  if (!reservation) { res.status(404).json({ success: false, error: '未找到该预约' }); return }
  if (reservation.status !== 'pending') { res.status(400).json({ success: false, error: '只有待审批的预约才能审批' }); return }
  reservation.status = 'approved'
  reservation.updatedAt = new Date().toISOString()
  res.json({ success: true, data: reservation })
})

router.put('/:id/reject', async (req: Request, res: Response): Promise<void> => {
  const { reason } = req.body as { reason: string }
  const reservation = mockReservations.find(r => r.id === req.params.id)
  if (!reservation) { res.status(404).json({ success: false, error: '未找到该预约' }); return }
  if (reservation.status !== 'pending') { res.status(400).json({ success: false, error: '只有待审批的预约才能驳回' }); return }
  reservation.status = 'rejected'
  reservation.rejectReason = reason
  reservation.updatedAt = new Date().toISOString()
  res.json({ success: true, data: reservation })
})

router.put('/:id/cancel', async (req: Request, res: Response): Promise<void> => {
  const { reason } = req.body as { reason: string }
  const reservation = mockReservations.find(r => r.id === req.params.id)
  if (!reservation) { res.status(404).json({ success: false, error: '未找到该预约' }); return }
  if (reservation.status !== 'pending' && reservation.status !== 'approved') {
    res.status(400).json({ success: false, error: '只有待审批或已审批的预约才能取消' }); return }
  reservation.status = 'cancelled'
  reservation.cancelReason = reason
  reservation.updatedAt = new Date().toISOString()
  res.json({ success: true, data: reservation })
})

export default router