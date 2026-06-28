// ============================================================
// src/routes/admins.ts — CRUD de administradores
// ============================================================

import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import pool   from '../config/database';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

router.get(
  '/',
  authMiddleware,
  async (_req: Request, res: Response): Promise<void> => {
    try {
      const result = await pool.query(
        `SELECT id, username, full_name, email, is_active, last_login_at, created_at
         FROM   admins WHERE is_active = TRUE ORDER BY username ASC`
      );
      res.status(200).json(result.rows);
    } catch (err) {
      console.error('Error en GET /api/admins:', err);
      res.status(500).json({ error: 'Error al obtener administradores.' });
    }
  }
);

router.post(
  '/',
  authMiddleware,
  async (req: Request, res: Response): Promise<void> => {
    const { username, password, full_name, email } = req.body as {
      username: string; password: string; full_name?: string; email?: string;
    };

    if (!username?.trim() || username.trim().length < 3) {
      res.status(400).json({ error: 'El username debe tener al menos 3 caracteres.' });
      return;
    }
    if (!password || password.length < 6) {
      res.status(400).json({ error: 'La contraseña del admin debe tener al menos 6 caracteres.' });
      return;
    }

    try {
      const hash = await bcrypt.hash(password, 10);
      const result = await pool.query(
        `INSERT INTO admins (username, password_hash, full_name, email)
         VALUES ($1, $2, $3, $4)
         RETURNING id, username, full_name, email, created_at`,
        [username.toLowerCase().trim(), hash, full_name?.trim() ?? null, email?.toLowerCase().trim() ?? null]
      );
      res.status(201).json({ admin: result.rows[0], error: null });
    } catch (err: unknown) {
      if ((err as { code?: string }).code === '23505') {
        res.status(409).json({ admin: null, error: 'Ese username ya existe.' });
        return;
      }
      console.error('Error en POST /api/admins:', err);
      res.status(500).json({ admin: null, error: 'Error al crear el administrador.' });
    }
  }
);

router.patch(
  '/:id',
  authMiddleware,
  async (req: Request, res: Response): Promise<void> => {
    const adminId = parseInt(req.params.id, 10);
    if (isNaN(adminId)) { res.status(400).json({ error: 'ID inválido.' }); return; }

    const { full_name, email, password, is_active } = req.body as {
      full_name?: string; email?: string; password?: string; is_active?: boolean;
    };

    const updates: string[] = [];
    const values:  unknown[] = [];
    let   idx = 1;

    if (full_name !== undefined) { updates.push(`full_name=$${idx++}`); values.push(full_name.trim()); }
    if (email     !== undefined) { updates.push(`email=$${idx++}`);     values.push(email.toLowerCase().trim()); }
    if (is_active !== undefined) { updates.push(`is_active=$${idx++}`); values.push(is_active); }
    if (password  !== undefined) {
      if (password.length < 6) { res.status(400).json({ error: 'Mínimo 6 caracteres.' }); return; }
      const hash = await bcrypt.hash(password, 10);
      updates.push(`password_hash=$${idx++}`); values.push(hash);
    }

    if (!updates.length) { res.status(400).json({ error: 'Sin campos para actualizar.' }); return; }
    values.push(adminId);

    try {
      const result = await pool.query(
        `UPDATE admins SET ${updates.join(',')} WHERE id=$${idx}
         RETURNING id,username,full_name,email,is_active`,
        values
      );
      if (!result.rows.length) { res.status(404).json({ error: 'Admin no encontrado.' }); return; }
      res.status(200).json({ admin: result.rows[0], error: null });
    } catch (err) {
      console.error('Error en PATCH /api/admins/:id:', err);
      res.status(500).json({ error: 'Error al actualizar el administrador.' });
    }
  }
);

router.delete(
  '/:id',
  authMiddleware,
  async (req: Request, res: Response): Promise<void> => {
    const targetId    = parseInt(req.params.id, 10);
    const requesterId = req.user!.id;

    if (isNaN(targetId)) { res.status(400).json({ error: 'ID inválido.' }); return; }

    if (targetId === requesterId) {
      res.status(400).json({ error: 'No puedes desactivar tu propia cuenta.' });
      return;
    }

    try {
      const result = await pool.query(
        `UPDATE admins SET is_active=FALSE WHERE id=$1 RETURNING id`, [targetId]
      );
      if (!result.rows.length) { res.status(404).json({ error: 'Admin no encontrado.' }); return; }
      res.status(200).json({ ok: true, message: `Administrador #${targetId} desactivado.` });
    } catch (err) {
      console.error('Error en DELETE /api/admins/:id:', err);
      res.status(500).json({ error: 'Error al desactivar el administrador.' });
    }
  }
);

export default router;
