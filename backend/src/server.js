import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

const entities = [
  { id: 1, title: 'Товар 1', price: 1000 },
  { id: 2, title: 'Товар 2', price: 2000 },
  { id: 3, title: 'Товар 3', price: 1500 }
]

app.get('/api/entities', (req, res) => {
  setTimeout(() => {
    res.json(entities)
  }, 300)
})

app.get('/api/entities/:id', (req, res) => {
  const id = Number(req.params.id)
  const item = entities.find(e => e.id === id)
  if (!item) return res.status(404).json({ error: 'Not found' })
  res.json(item)
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})