import dotenv from 'dotenv'
import path from 'node:path'
import pg from 'pg'
import { fileURLToPath } from 'node:url'

const envPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '.env')

dotenv.config({ path: envPath })

const { Pool } = pg

if (!process.env.DATABASE_URL && !process.env.PGDATABASE && !process.env.DB_NAME) {
    throw new Error('Database connection is not configured. Set DATABASE_URL, PGDATABASE, or DB_NAME in .env.')
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    host:     process.env.DB_HOST,
    port:     process.env.DB_PORT,
    database: process.env.DB_NAME,
    user:     process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : undefined,
})

export function query(text, params) {
    return pool.query(text, params)
}

export default pool
