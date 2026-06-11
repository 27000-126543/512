import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth'
import usersRoutes from './routes/users'
import instrumentsRoutes from './routes/instruments'
import reservationsRoutes from './routes/reservations'
import notificationsRoutes from './routes/notifications'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/instruments', instrumentsRoutes)
app.use('/api/reservations', reservationsRoutes)
app.use('/api/notifications', notificationsRoutes)

app.get('/api/health', (req, res) => {
  res.json({ success: true, data: { status: 'ok', timestamp: new Date().toISOString() } })
})

export default app