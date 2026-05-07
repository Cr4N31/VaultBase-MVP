import express from 'express'
import { createOrganization, DuplicateOrganizationError, ValidationError } from '../services/orgService.js'

const router = express.Router()

router.post('/registerOrg', async (req, res) => {
    try {
        const organization = await createOrganization(req.body || {})

        return res.status(201).json({
            organization,
        })
    } catch (error) {
        if (error instanceof DuplicateOrganizationError) {
            return res.status(409).json({
                error: 'ORGANIZATION_ALREADY_EXISTS',
                message: error.message,
            })
        }

        if (error instanceof ValidationError) {
            return res.status(400).json({
                error: 'INVALID_REGISTRATION',
                message: error.message,
            })
        }

        console.error('Registration failed:', error)

        return res.status(500).json({
            error: 'REGISTRATION_FAILED',
            message: 'Unable to register organization.',
        })
    }
})

export default router
