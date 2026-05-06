import pool from './config/db.js'

async function testDb() {
    try {
        const connectionResult = await pool.query('SELECT now() AS "connectedAt"')
        const tableResult = await pool.query(`
            SELECT EXISTS (
                SELECT 1
                FROM information_schema.tables
                WHERE table_schema = 'public'
                AND table_name = 'organizations'
            ) AS "hasOrganizationsTable"
        `)

        console.log('Database connection successful.')
        console.log(`Connected at: ${connectionResult.rows[0].connectedAt}`)
        console.log(`Organizations table exists: ${tableResult.rows[0].hasOrganizationsTable}`)
    } catch (error) {
        console.error('Database connection failed.')
        console.error(error.message)
        process.exitCode = 1
    } finally {
        await pool.end()
    }
}

testDb()
