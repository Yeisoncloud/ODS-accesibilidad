// ============================================================
// src/routes/users.ts — CRUD completo de usuarios
// ============================================================

import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import pool   from '../config/database';
import { authMiddleware }    from '../middleware/authMiddleware';
import { validateCreateUser } from '../middleware/validateRequest';
import {
  PublicUser, CreateUserPayload,
  UserResponse, AccessibilityMode
} from '../types';

const router = Router();
const PUB = 'id, username, name, mode, is_active, created_at';

router.get(
  '/',
  authMiddleware,
  async (_req: Request, res: Response): Promise<void> => {
    try {
      const result = await pool.query<PublicUser>(
        `SELECT ${PUB} FROM users WHERE is_active = TRUE ORDER BY id ASC`
      );
      res.status(200).json(result.rows);
    } catch (err) {
      console.error('Error en GET /api/users:', err);
      res.status(500).json({ error: 'Error al obtener los usuarios.' });
    }
  }
);

router.get(
  '/:id',
  authMiddleware,
  async (req: Request, res: Response): Promise<void> => {
    const userId = parseInt(req.params.id, 10);
    if (isNaN(userId)) {
      res.status(400).json({ error: 'El ID debe ser un número entero.' });
      return;
    }

    try {
      const result = await pool.query<PublicUser>(
        `SELECT ${PUB} FROM users WHERE id = $1`, [userId]
      );

      if (result.rows.length === 0) {
        res.status(404).json({ error: `Usuario #${userId} no encontrado.` });
        return;
      }

      res.status(200).json(result.rows[0]);
    } catch (err) {
      console.error('Error en GET /api/users/:id:', err);
      res.status(500).json({ error: 'Error al obtener el usuario.' });
    }
  }
);

router.post(
  '/',
  authMiddleware,
  validateCreateUser,
  async (req: Request, res: Response): Promise<void> => {
    const { username, password, name, mode = null } = req.body as CreateUserPayload;
    const adminId = req.user!.id;

    try {
      const exists = await pool.query(
        'SELECT id FROM users WHERE username = $1',
        [username.toLowerCase().trim()]
      );
      if (exists.rows.length > 0) {
        const response: UserResponse = {
          user: null, error: 'El nombre de usuario ya existe. Por favor elige otro.',
        };
        res.status(409).json(response);
        return;
      }

      const passwordHash = await bcrypt.hash(password, 10);

      const result = await pool.query<PublicUser>(
        `INSERT INTO users (username, password_hash, name, mode, created_by)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING ${PUB}`,
        [username.toLowerCase().trim(), passwordHash, name.trim(), mode, adminId]
      );

      const response: UserResponse = { user: result.rows[0], error: null };
      res.status(201).json(response);

    } catch (err: unknown) {
      if ((err as { code?: string }).code === '23505') {
        res.status(409).json({ user: null, error: 'El nombre de usuario ya existe.' });
        return;
      }
      console.error('Error en POST /api/users:', err);
      res.status(500).json({ user: null, error: 'Error al crear el usuario. Intenta de nuevo.' });
    }
  }
);

router.patch(
  '/:id',
  authMiddleware,
  async (req: Request, res: Response): Promise<void> => {
    const userId = parseInt(req.params.id, 10);
    if (isNaN(userId)) {
      res.status(400).json({ error: 'El ID debe ser un número entero.' });
      return;
    }

    const { name, mode, is_active, password } = req.body as {
      name?: string; mode?: AccessibilityMode | null;
      is_active?: boolean; password?: string;
    };

    const updates: string[] = [];
    const values:  unknown[] = [];
    let   idx = 1;

    if (name !== undefined) {
      if (name.trim().length < 2) {
        res.status(400).json({ error: 'El nombre debe tener al menos 2 caracteres.' });
        return;
      }
      updates.push(`name = $${idx++}`); values.push(name.trim());
    }
    if (mode !== undefined) { updates.push(`mode = $${idx++}`); values.push(mode); }
    if (is_active !== undefined) { updates.push(`is_active = $${idx++}`); values.push(is_active); }
    if (password !== undefined) {
      if (password.length < 4) {
        res.status(400).json({ error: 'La contraseña debe tener al menos 4 caracteres.' });
        return;
      }
      const hash = await bcrypt.hash(password, 10);
      updates.push(`password_hash = $${idx++}`); values.push(hash);
    }

    if (updates.length === 0) {
      res.status(400).json({ error: 'No se enviaron campos para actualizar.' });
      return;
    }

    values.push(userId);

    try {
      const result = await pool.query<PublicUser>(
        `UPDATE users SET ${updates.join(', ')} WHERE id = $${idx} RETURNING ${PUB}`,
        values
      );

      if (result.rows.length === 0) {
        res.status(404).json({ error: `Usuario #${userId} no encontrado.` });
        return;
      }

      res.status(200).json({ user: result.rows[0], error: null } as UserResponse);
    } catch (err) {
      console.error('Error en PATCH /api/users/:id:', err);
      res.status(500).json({ error: 'Error al actualizar el usuario.' });
    }
  }
);

router.delete(
  '/:id',
  authMiddleware,
  async (req: Request, res: Response): Promise<void> => {
    const userId = parseInt(req.params.id, 10);
    if (isNaN(userId)) {
      res.status(400).json({ error: 'El ID debe ser un número entero.' });
      return;
    }

    try {
      const result = await pool.query<{ id: number }>(
        `UPDATE users SET is_active = FALSE WHERE id = $1 RETURNING id`,
        [userId]
      );

      if (result.rows.length === 0) {
        res.status(404).json({ error: `Usuario #${userId} no encontrado.` });
        return;
      }

      res.status(200).json({ ok: true, message: `Usuario #${userId} desactivado correctamente.` });
    } catch (err) {
      console.error('Error en DELETE /api/users/:id:', err);
      res.status(500).json({ error: 'Error al desactivar el usuario.' });
    }
  }
);

export default router;
