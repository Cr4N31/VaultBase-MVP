import { query } from "../../config/db.js"
import { encrypt } from "./encryptionService.js"

export async function storeEncryptedRecords({ orgId, records }){
    if (!orgId) throw new Error('Organization ID is required.');
    if (!records?.length) throw new Error('No records to store.');

    const committedAt = new Date()

    const values = records.map(record => [
        orgId,
        encrypt(record.studentName),
        encrypt(record.studentId),
        encrypt(record.className),
        encrypt(record.subject),
        record.score,
        encrypt(record.grade),
        encrypt(record.term),
        encrypt(record.session),
        committedAt,
    ])

    let paramIndex = 1
    const placeholders = values.map(() => {
        const row = `($${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++})`
        return row
    }).join(', ')

    const flatValues = values.flat()

    await query(
        `INSERT INTO student_records 
            (org_id, student_name, student_id, class_name, subject, score, grade, term, session, committed_at) 
        VALUES ${placeholders}`,
        flatValues
    )


    return{
        orgId,
        committedCount: records.length,
        committedAt: committedAt.toISOString(),
        encryptionStatus: 'AES-256-CBC - AII encrypted (names, IDs, class, subject, grade, term, session)',
    }
}