import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import registrationRoutes from './routes/registration.js'
import uploadRoutes from './routes/upload.js'
import searchRoutes from './routes/search.js'

dotenv.config({ path: '../.env' })

const app = express()
const PORT = process.env.PORT || 3000

console.log('ENCRYPTION_KEY loaded:', !!process.env.ENCRYPTION_KEY)

app.use(cors())
app.use(express.json())

app.use('/api', registrationRoutes)
app.use('/api', uploadRoutes)
app.use('/api', searchRoutes)

app.listen(PORT, () => {
  console.log(`VaultBase server running on port ${PORT}`)
})
