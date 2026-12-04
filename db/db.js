import pg from 'pg'
import "dotenv/config"

const { Pool } = pg

const pool = new Pool({
    user: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
    host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    database: process.env.PG_DB,
})

pool.on('error', (err) => {
  console.error('Unexpected idle database client error:', err.message);
});

export default pool;


