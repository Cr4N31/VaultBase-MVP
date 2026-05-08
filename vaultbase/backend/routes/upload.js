import express from 'express'
import multer from 'multer'
import { parseStudentSpreadsheet } from '../services/parserService.js'
import { storeEncryptedRecords } from '../services/storageService.js'

const router = express.Router()
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
    fileFilter: (req, file, callback) => {
        const lowerName = file.originalname.toLowerCase()
        const isSpreadsheet = lowerName.endsWith('.csv') || lowerName.endsWith('.xlsx')

        if (!isSpreadsheet) {
            callback(new Error('Only CSV and XLSX spreadsheet files are allowed.'))
            return
        }

        callback(null, true)
    },
})

router.post('/uploadSpreadsheet', (req, res) => {
    upload.single('spreadsheet')(req, res, (uploadError) => {
        try {
            if (uploadError) {
                return res.status(400).json({ message: uploadError.message })
            }

            if (!req.file) {
                return res.status(400).json({ message: 'Spreadsheet file is required.' })
            }

            const result = parseStudentSpreadsheet(req.file)
            return res.status(200).json(result)
        } catch (error) {
            console.error('Spreadsheet upload failed:', error)
            return res.status(400).json({
                message: error.message || 'Unable to parse spreadsheet.',
            })
        }
    })
})

router.post('/commitRecords', async (req, res) => {
    try {
        const result = await storeEncryptedRecords({
            orgId: req.body?.orgId,
            records: req.body?.records,
        })

        return res.status(201).json(result)
    } catch (error) {
        console.error('Commit records failed:', error)
        return res.status(400).json({
            message: error.message || 'Unable to commit records.',
        })
    }
})

export default router