// ============================================================
// src/middleware/validateRequest.ts
// Valida los body de los requests antes de tocar la BD.
// ============================================================

import { Request, Response, NextFunction } from 'express';

const VALID_MODES = ['blind', 'mute', 'deaf'] as const;

export function validateLogin(
  req: Request, res: Response, next: NextFunction
): void {
  const { username, password } = req.body ?? {};

  if (!username || typeof username !== 'string' || !username.trim()) {
    res.status(400).json({ error: 'El nombre de usuario es obligatorio.' });
    return;
  }
  if (!password || typeof password !== 'string') {
    res.status(400).json({ error: 'La contraseña es obligatoria.' });
    return;
  }
  next();
}

export function validateCreateUser(
  req: Request, res: Response, next: NextFunction
): void {
  const { username, password, name, mode } = req.body ?? {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    res.status(400).json({ error: 'El nombre completo es obligatorio (mínimo 2 caracteres).' });
    return;
  }
  if (!username || typeof username !== 'string' || username.trim().length < 3) {
    res.status(400).json({ error: 'El usuario es obligatorio (mínimo 3 caracteres).' });
    return;
  }
  if (!password || typeof password !== 'string' || password.length < 4) {
    res.status(400).json({ error: 'La contraseña debe tener al menos 4 caracteres.' });
    return;
  }
  if (mode !== null && mode !== undefined && !VALID_MODES.includes(mode)) {
    res.status(400).json({
      error: `Modo inválido: "${mode}". Valores permitidos: blind, mute, deaf o null.`,
    });
    return;
  }
  next();
}
