import { Client, Pool } from 'pg' //con typescript devi anche runnare "npm install -D @types/pg"
//const client = await new Client().connect()
const client = new Client({ ssl: true }) //check di sicurezza per la connessione


//----------------- POSTGRE connection

try {
  const res = await client.query('SELECT $1::text as message', ['Hello world!'])
  console.log(res.rows[0].message) // Hello world!
} catch (err) {
  console.error(err)
} finally {
  await client.end()
}

// --------------------------
/* https://dev.to/yugjadvani/advanced-integration-connecting-postgresql-with-nodejs-in-a-typescript-ecosystem-3nnh
 * Database Configuration Module
 * 
 * This module sets up and manages a PostgreSQL connection pool using the `pg` library.
 * It leverages environment variables for secure configuration and includes an asynchronous
 * verification function to confirm connectivity at startup.
 */

import dotenv from 'dotenv';

//import cron from 'node-cron'; // Optional: Use for scheduled health checks or maintenance tasks.

// [2] Load environment variables from .env file
dotenv.config();


// [3] PostgreSQL connection pool configuration using environment variables
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

/* [4]
 * Asynchronously verifies the PostgreSQL connection.
 * Ensures that any issues are logged immediately at application startup.
 */
async function verifyConnection(): Promise<void> {
  try {
    // Attempt to acquire a client from the pool
    const client = await pool.connect();
    console.log('✅ Connected to PostgreSQL database');
    client.release(); // Release the client back to the pool
  } catch (error) {
    console.error('❌ Error connecting to the database:', error);
  }
}

// [5] Immediately verify connection upon module load.
verifyConnection();

// Export the pool to be used across the application.
export default pool;