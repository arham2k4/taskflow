require('dotenv').config()
const express = require('express')
const cors = require('cors')
const pool = require('./db')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

const authRoutes = require('./routes/auth')
app.use('/api/auth', authRoutes)

const taskRoutes = require('./routes/tasks')
app.use('/api/tasks', taskRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'TaskFlow backend is running' })
})

app.get('/api/db-check', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()')
    res.json({ db: 'connected', time: result.rows[0].now })
  } catch (err) {
    res.status(500).json({ db: 'error', message: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})