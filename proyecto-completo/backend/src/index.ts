// ============================================================
// src/index.ts — Servidor Express Principal
// Para arrancar: npm run dev
// ============================================================

import express, { Request, Response } from 'express';
import cors   from 'cors';
import dotenv from 'dotenv';

import { testConnection }         from './config/database';
import { errorHandler, notFound } from './middleware/errorHandler';
import authRoutes                 from './routes/auth';
import usersRoutes                from './routes/users';
import adminsRoutes               from './routes/admins';

dotenv.config();

const app  = express();
const PORT = parseInt(process.env.PORT ?? '3001', 10);

app.use(
  cors({
    origin:         process.env.FRONTEND_URL ?? 'http://localhost:3000',
    credentials:    true,
    methods:        ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

if (process.env.NODE_ENV === 'development') {
  app.use((req, _res, next) => {
    const now = new Date().toLocaleTimeString('es-CO', { hour12: false });
    console.log(`  [${now}]  ${req.method.padEnd(7)} ${req.path}`);
    next();
  });
}

app.get('/health', async (_req: Request, res: Response) => {
  const dbOk = await testConnection();
  const status = dbOk ? 200 : 503;
  res.status(status).json({
    status:      dbOk ? 'ok' : 'degraded',
    database:    dbOk ? 'connected' : 'unreachable',
    environment: process.env.NODE_ENV ?? 'development',
    timestamp:   new Date().toISOString(),
    version:     '1.0.0',
  });
});

app.use('/api/auth',   authRoutes);
app.use('/api/users',  usersRoutes);
app.use('/api/admins', adminsRoutes);

app.use(notFound);
app.use(errorHandler);

async function bootstrap(): Promise<void> {
  console.log('');
  console.log('  Iniciando Sistema de Accesibilidad — API...');
  console.log('');

  const dbConnected = await testConnection();

  if (!dbConnected) {
    console.error('');
    console.error('  ❌ No se pudo conectar a PostgreSQL.');
    console.error('  → Verifica que PostgreSQL esté corriendo en Windows.');
    console.error('  → Verifica la contraseña en el archivo .env (DB_PASSWORD).');
    console.error('  → Verifica que la BD "accesibilidad" exista en pgAdmin.');
    console.error('');
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log('');
    console.log('  ╔══════════════════════════════════════════╗');
    console.log('  ║     SISTEMA DE ACCESIBILIDAD — API       ║');
    console.log('  ╠══════════════════════════════════════════╣');
    console.log(`  ║  🚀  http://localhost:${PORT}               ║`);
    console.log(`  ║  🐘  PostgreSQL local conectado           ║`);
    console.log(`  ║  🌍  Entorno: ${(process.env.NODE_ENV ?? 'dev').padEnd(27)}║`);
    console.log('  ╚══════════════════════════════════════════╝');
    console.log('');
    console.log('  Endpoints activos:');
    console.log(`  GET    http://localhost:${PORT}/health`);
    console.log(`  POST   http://localhost:${PORT}/api/auth/login`);
    console.log(`  GET    http://localhost:${PORT}/api/users`);
    console.log(`  POST   http://localhost:${PORT}/api/users`);
    console.log(`  PATCH  http://localhost:${PORT}/api/users/:id`);
    console.log(`  DELETE http://localhost:${PORT}/api/users/:id`);
    console.log('');
    console.log('  ⚠️  DEJA ESTA TERMINAL ABIERTA — no la cierres');
    console.log('  ⚠️  No ejecutes otro comando aquí (npm test, etc.)');
    console.log('');
  });
}

bootstrap().catch(console.error);

export default app;
