// ============================================================
// src/middleware/errorHandler.ts
// Maneja errores no controlados y traduce códigos de PostgreSQL.
// ============================================================

import { Request, Response, NextFunction } from 'express';

interface AppError extends Error {
  status?: number;
  code?:   string;
}

export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err.code === '23505') {
    res.status(409).json({ error: 'Ya existe un registro con ese nombre de usuario.' });
    return;
  }
  if (err.code === '23503') {
    res.status(400).json({ error: 'Referencia a un registro que no existe.' });
    return;
  }
  if (err.code === '22P02') {
    res.status(400).json({ error: 'Tipo de dato inválido en la solicitud.' });
    return;
  }

  const status  = err.status ?? 500;
  const message = status === 500
    ? 'Error interno del servidor. Contacta al administrador.'
    : err.message;

  if (status === 500) console.error('❌ Error no controlado:', err);

  res.status(status).json({ error: message });
}

export function notFound(req: Request, res: Response): void {
  res.status(404).json({
    error: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
}
