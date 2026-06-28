// ============================================================
// src/middleware/authMiddleware.ts
// Verifica el JWT en el header Authorization de cada request.
// ============================================================

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JwtPayload } from '../types';

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Acceso no autorizado. Se requiere un token JWT.' });
    return;
  }

  const token  = authHeader.split(' ')[1];
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    console.error('❌ JWT_SECRET no está configurado en el .env');
    res.status(500).json({ error: 'Error de configuración del servidor.' });
    return;
  }

  try {
    const decoded = jwt.verify(token, secret) as JwtPayload;
    req.user = decoded;
    next();
  } catch (err) {
    const isExpired = err instanceof jwt.TokenExpiredError;
    res.status(401).json({
      error: isExpired
        ? 'Tu sesión ha expirado. Por favor inicia sesión de nuevo.'
        : 'Token inválido. Por favor inicia sesión de nuevo.',
    });
  }
}
