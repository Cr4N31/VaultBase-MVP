import XLSX from 'xlsx'
import pool from '../../config/db.js'

const REQUIRED_FIELDS = [
    'name',
    'studentId',
    'className',
    'subject',
    'score',
    'grade',
    'term',
    'session',
]

const HEADER_ALIASES = {
    name: ['name', 'student name', 'student'],
    studentId: ['student id', 'studentid', 'id', 'admission no', 'admission number'],
    className: ['class', 'class name', 'classname'],
    subject: ['subject', 'course'],
    score: ['score', 'marks', 'mark'],
    grade: ['grade'],
    term: ['term'],
    session: ['session', 'academic session', 'year'],
}

function normalizeHeader(header) {
    return String(header || '').trim().toLowerCase().replace(/[_-]+/g, ' ')
}

function resolveFieldName(header) {
    const normalizedHeader = normalizeHeader(header)
    const match = Object.entries(HEADER_ALIASES).find(([, aliases]) => aliases.includes(normalizedHeader))

    return match?.[0] || null
}

function normalizeRow(rawRow) {
    return Object.entries(rawRow).reduce((record, [header, value]) => {
        const fieldName = resolveFieldName(header)

        if (!fieldName) {
            return record
        }

        record[fieldName] = typeof value === 'string' ? value.trim() : value
        return record
    }, {})
}

function validateRecord(record, seenStudentIds) {
    const issues = []

    REQUIRED_FIELDS.forEach((field) => {
        if (record[field] === undefined || record[field] === null || String(record[field]).trim() === '') {
            issues.push({
                field,
                message: `${field} is required.`,
            })
        }
    })

    const studentId = String(record.studentId || '').trim()
    const score = Number(record.score)

    if (studentId && seenStudentIds.has(studentId)) {
        issues.push({
            field: 'studentId',
            message: 'Duplicate student ID in uploaded file.',
        })
    }

    if (record.score !== undefined && record.score !== null && String(record.score).trim() !== '') {
        if (Number.isNaN(score) || score < 0 || score > 100) {
            issues.push({
                field: 'score',
                message: 'Score must be a number from 0 to 100.',
            })
        }
    }

    if (issues.length === 0) {
        seenStudentIds.add(studentId)
    }

    return issues
}

function readWorksheetRows(file) {
    try {
        const workbook = XLSX.read(file.buffer, {
            type: 'buffer',
            raw: false,
            cellDates: false,
        })
        const sheetName = workbook.SheetNames[0]

        if (!sheetName) {
            throw new Error('No worksheets found in the spreadsheet.')
        }

        return XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], {
            defval: '',
        })
    } catch (error) {
        throw new Error(`Failed to read spreadsheet: ${error.message}`)
    }
}

export function parseStudentSpreadsheet(file) {
    const rows = readWorksheetRows(file)
    const seenStudentIds = new Set()
    const cleanRecords = []
    const flaggedRecords = []

    rows.forEach((rawRow, index) => {
        const normalizedRecord = normalizeRow(rawRow)
        const issues = validateRecord(normalizedRecord, seenStudentIds)
        const rowNumber = index + 2

        if (issues.length > 0) {
            flaggedRecords.push({
                rowNumber,
                issues,
                rawRecord: rawRow,
                record: normalizedRecord,
            })
            return
        }

        cleanRecords.push({
            name: String(normalizedRecord.name).trim(),
            studentId: String(normalizedRecord.studentId).trim(),
            className: String(normalizedRecord.className).trim(),
            subject: String(normalizedRecord.subject).trim(),
            score: Number(normalizedRecord.score),
            grade: String(normalizedRecord.grade).trim(),
            term: String(normalizedRecord.term).trim(),
            session: String(normalizedRecord.session).trim(),
        })
    })

    return {
        summary: {
            fileName: file.originalname,
            fileType: file.originalname.toLowerCase().endsWith('.csv') ? 'CSV' : 'XLSX',
            totalRows: rows.length,
            cleanRows: cleanRecords.length,
            flaggedRows: flaggedRecords.length,
            requiredFields: REQUIRED_FIELDS,
        },
        cleanRecords,
        flaggedRecords,
    }
}

export async function commitStudentRecords({ orgId, records }) {
    if (!orgId || typeof orgId !== 'string') {
        throw new Error('orgId is required to commit records.')
    }

    if (!Array.isArray(records) || records.length === 0) {
        throw new Error('No clean records were provided for commit.')
    }

    const client = await pool.connect()

    try {
        await client.query('BEGIN')

        const insertedRecords = []

        for (const record of records) {
            const result = await client.query(
                `INSERT INTO student_records (
                    org_id,
                    student_name,
                    student_id,
                    class_name,
                    subject,
                    score,
                    grade,
                    term,
                    session
                )
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                RETURNING
                    id,
                    org_id AS "orgId",
                    student_name AS "name",
                    student_id AS "studentId",
                    class_name AS "className",
                    subject,
                    score,
                    grade,
                    term,
                    session,
                    created_at AS "createdAt"`,
                [
                    orgId,
                    record.name,
                    record.studentId,
                    record.className,
                    record.subject,
                    record.score,
                    record.grade,
                    record.term,
                    record.session,
                ],
            )

            insertedRecords.push(result.rows[0])
        }

        await client.query('COMMIT')

        return {
            committedCount: insertedRecords.length,
            records: insertedRecords,
        }
    } catch (error) {
        await client.query('ROLLBACK')
        throw error
    } finally {
        client.release()
    }
}
