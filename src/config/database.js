import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'trello_db',
  password: process.env.DB_PASS || '',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
});

pool.on('connect', () => console.log('✅ PostgreSQL connected'));

export default pool;
