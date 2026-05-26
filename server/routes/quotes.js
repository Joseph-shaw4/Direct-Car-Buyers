import { Router } from 'express'
import { saveLead } from '../db.js'

const router = Router()

const REQUIRED = ['make', 'model', 'year', 'condition', 'odometer', 'name', 'phone', 'email', 'postcode']

router.post('/', (req, res) => {
  for (const field of REQUIRED) {
    if (!req.body[field]) {
      return res.status(400).json({ success: false, error: `Missing field: ${field}` })
    }
  }

  const { make, model, year, condition, odometer, name, phone, email, postcode } = req.body
  const leadId = saveLead({ make, model, year, condition, odometer, name, phone, email, postcode })

  res.json({ success: true, leadId })
})

export default router
