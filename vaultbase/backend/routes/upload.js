import express from 'express'
import multer from 'multer'
import { commitStudentRecords, parseStudentSpreadsheet } from '../services/parserService.js'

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
    console.log('Upload request received');
    upload.single('spreadsheet')(req, res, (uploadError) => {
        console.log('Multer processed, uploadError:', uploadError);
        try {
            if (uploadError) {
                console.log('Upload error:', uploadError.message);
                return res.status(400).json({
                    message: uploadError.message,
                })
            }

            if (!req.file) {
                console.log('No file provided');
                return res.status(400).json({
                    message: 'Spreadsheet file is required.',
                })
            }

            console.log('File received:', req.file.originalname, 'size:', req.file.size);
            const result = parseStudentSpreadsheet(req.file)
            console.log('Parsing successful, clean records:', result.cleanRecords.length, 'flagged:', result.flaggedRecords.length);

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
        const result = await commitStudentRecords({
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
