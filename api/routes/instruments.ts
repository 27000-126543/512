import { Router, type Request, type Response } from 'express'
import { mockInstruments, getInstrumentById, getInstrumentsByCategory } from '../../src/mock/instruments'
import type { Instrument, InstrumentCategory, InstrumentStatus } from '../../shared/types'

const router = Router()

router.get('/', async (req: Request, res: Response): Promise<void> => {
  const { category, status } = req.query as { category?: InstrumentCategory; status?: InstrumentStatus }
  let result = [...mockInstruments]
  if (category) { result = result.filter(i => i.category === category) }
  if (status) { result = result.filter(i => i.status === status) }
  res.json({ success: true, data: result })
})

router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  const instrument = getInstrumentById(req.params.id)
  if (!instrument) { res.status(404).json({ success: false, error: '未找到该仪器' }); return }
  res.json({ success: true, data: instrument })
})

router.post('/', async (req: Request, res: Response): Promise<void> => {
  const { name, model, location, rate, admin, adminId, category, specifications, description } = req.body as {
    name: string; model: string; location: string; rate: number; admin: string; adminId: string
    category: InstrumentCategory; specifications?: string; description?: string
  }
  if (!name || !model || !location || rate === undefined || !admin || !adminId || !category) {
    res.status(400).json({ success: false, error: '缺少必要字段' }); return
  }
  const newId = `INST-${String(mockInstruments.length + 1).padStart(3, '0')}`
  const newInstrument: Instrument = { id: newId, name, model, location, rate, admin, adminId, category,
    status: 'available', specifications: specifications || '', description: description || '',
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), }
  mockInstruments.push(newInstrument)
  res.status(201).json({ success: true, data: newInstrument })
})

router.put('/:id', async (req: Request, res: Response): Promise<void> => {
  const index = mockInstruments.findIndex(i => i.id === req.params.id)
  if (index === -1) { res.status(404).json({ success: false, error: '未找到该仪器' }); return }
  const updated = { ...mockInstruments[index], ...req.body, id: mockInstruments[index].id, updatedAt: new Date().toISOString() }
  mockInstruments[index] = updated
  res.json({ success: true, data: updated })
})

router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  const index = mockInstruments.findIndex(i => i.id === req.params.id)
  if (index === -1) { res.status(404).json({ success: false, error: '未找到该仪器' }); return }
  mockInstruments.splice(index, 1)
  res.json({ success: true, message: '仪器已删除' })
})

export default router