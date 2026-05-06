import crypto from 'node:crypto'
import { query } from '../../config/db.js'

const ALLOWED_ORG_TYPES = new Set(['SME School', 'Large School', 'Clinic', 'Business'])
const ALLOWED_PRIMARY_DATA_TYPES = new Set(['student record', 'student records'])
const UNIQUE_VIOLATION = '23505'

export class DuplicateOrganizationError extends Error {
    constructor(orgName) {
        super(`Organization "${orgName}" is already registered.`)
        this.name = 'DuplicateOrganizationError'
        this.statusCode = 409
    }
}

export class ValidationError extends Error {
    constructor(message) {
        super(message)
        this.name = 'ValidationError'
        this.statusCode = 400
    }
}

function requiredString(value, fieldName) {
    if (typeof value !== 'string' || value.trim() === '') {
        throw new ValidationError(`${fieldName} is required.`)
    }

    return value.trim()
}

function validateRegistration(input) {
    const orgName = requiredString(input.orgName, 'Organization name')
    const orgType = requiredString(input.orgType, 'Organization type')
    const primaryDataType = requiredString(input.primaryDataType || input.dataType, 'Primary data type')
    const adminName = requiredString(input.adminName, 'Admin name')
    const adminEmail = requiredString(input.adminEmail, 'Admin email').toLowerCase()

    if (!ALLOWED_ORG_TYPES.has(orgType)) {
        throw new ValidationError('Organization type is not allowed.')
    }

    if (!ALLOWED_PRIMARY_DATA_TYPES.has(primaryDataType.toLowerCase())) {
        throw new ValidationError('VaultBase MVP only accepts student records.')
    }

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(adminEmail)) {
        throw new ValidationError('Admin email must be a valid email address.')
    }

    return {
        orgName,
        orgType,
        primaryDataType,
        adminName,
        adminEmail,
    }
}

function generateOrgId() {
    const year = new Date().getFullYear()
    const random = crypto.randomInt(10000, 100000)

    return `VB-${year}-${random}`
}

export async function createOrganization(input) {
    const registration = validateRegistration(input)

    for (let attempt = 0; attempt < 5; attempt += 1) {
        const orgId = generateOrgId()

        try {
            const result = await query(
                `INSERT INTO organizations (
                    org_id,
                    org_name,
                    org_type,
                    primary_data_type,
                    admin_name,
                    admin_email
                )
                VALUES ($1, $2, $3, $4, $5, $6)
                RETURNING
                    id,
                    org_id AS "orgId",
                    org_name AS "orgName",
                    org_type AS "orgType",
                    primary_data_type AS "primaryDataType",
                    admin_name AS "adminName",
                    admin_email AS "adminEmail",
                    status,
                    created_at AS "createdAt"`,
                [
                    orgId,
                    registration.orgName,
                    registration.orgType,
                    registration.primaryDataType,
                    registration.adminName,
                    registration.adminEmail,
                ],
            )

            return result.rows[0]
        } catch (error) {
            if (error.code === UNIQUE_VIOLATION && error.constraint === 'organizations_org_name_key') {
                throw new DuplicateOrganizationError(registration.orgName)
            }

            if (error.code === UNIQUE_VIOLATION && error.constraint === 'organizations_org_id_key') {
                continue
            }

            throw error
        }
    }

    throw new Error('Unable to generate a unique organization ID.')
}

export const createOrg = createOrganization
