const express = require('express')
const cors = require('cors')

const app = express()

// Middleware: Allow frontend to talk to backend (different ports = cross-origin)
app.use(cors())
// Middleware: Parse JSON bodies
app.use(express.json())

// In-memory storage (replaces database for now)
const messages = []

// Endpoint: Handle form submission
app.post('/api/contact', (req, res) => {
  console.log('Received:', req.body)
  
  // Validation
  if (!req.body.name || !req.body.email) {
    return res.status(400).json({ error: 'Missing fields' })
  }
  
  // Store message
  messages.push({
    id: Date.now(),
    ...req.body,
    timestamp: new Date()
  })
  
  // Send success response
  res.status(201).json({ message: 'Saved successfully' })
})

// Endpoint: View all messages (for verification)
app.get('/api/messages', (req, res) => {
  res.json(messages)
})

app.listen(5000, () => {
  console.log('Backend server running on http://localhost:5000')
})