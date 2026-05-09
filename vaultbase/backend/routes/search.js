import express from 'express'
import { query } from '../../config/db.js'

const router = express.Router()

router.get('/search', async (req, res) => {
    try {
        const { name } = req.query

        if (!name || name.trim() === '') {
            return res.status(400).json({ message: 'Organization name is required.' })
        }

        const result = await query(
            `SELECT org_name FROM organizations WHERE org_name = $1 LIMIT 1`,
            [name.trim()]
        )

        if (result.rows.length === 0) {
            return res.status(200).json({ found: false })
        }

        return res.status(200).json({
            found: true,
            orgName: result.rows[0].org_name,
        })

    } catch (error) {
        console.error('Search failed:', error)
        return res.status(500).json({ message: 'Search failed. Please try again.' })
    }
})

export default router