// ============================================================
// src/config/database.ts
// Pool de conexión a PostgreSQL LOCAL (Windows + pgAdmin 4)
// SSL desactivado — solo para desarrollo local.
// ============================================================

import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  host:     process.env.DB_HOST     ?? 'localhost',
  port:     parseInt(process.env.DB_PORT ?? '5432', 10),
  database: process.env.DB_NAME     ?? 'accesibilidad',
  user:     process.env.DB_USER     ?? 'postgres',
  password: process.env.DB_PASSWORD,
  ssl:      false,
  max:                     10,
  idleTimeoutMillis:       30_000,
  connectionTimeoutMillis: 5_000,
});

pool.on('connect', () => {
  if (process.env.NODE_ENV !== 'test') {
    console.log('✅ Conectado a PostgreSQL local');
  }
});

pool.on('error', (err) => {
  console.error('❌ Error en el pool de PostgreSQL:', err.message);
});

export async function testConnection(): Promise<boolean> {
  try {
    const client = await pool.connect();
    const result = await client.query(
      "SELECT current_database() AS db, current_user AS usr"
    );
    const { db, usr } = result.rows[0];
    client.release();
    console.log(`✅ Base de datos: "${db}" | Usuario: "${usr}"`);
    return true;
  } catch (err) {
    console.error('❌ Error de conexión a PostgreSQL:', (err as Error).message);
    console.error('   → Verifica que PostgreSQL esté corriendo y la contraseña en .env');
    return false;
  }
}

export default pool;
