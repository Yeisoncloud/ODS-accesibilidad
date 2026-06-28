// ============================================================
// src/routes/auth.ts
// POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me
// ============================================================

import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt    from 'jsonwebtoken';
import pool   from '../config/database';
import { authMiddleware }  from '../middleware/authMiddleware';
import { validateLogin }   from '../middleware/validateRequest';
import { DbAdmin, LoginResponse, JwtPayload } from '../types';

const router = Router();

router.post(
  '/login',
  validateLogin,
  async (req: Request, res: Response): Promise<void> => {
    const { username, password } = req.body as { username: string; password: string };

    try {
      const result = await pool.query<DbAdmin>(
        `SELECT id, username, password_hash, full_name, is_active
         FROM   admins
         WHERE  username = $1`,
        [username.toLowerCase().trim()]
      );

      if (result.rows.length === 0) {
        res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
        return;
      }

      const admin = result.rows[0];

      if (!admin.is_active) {
        res.status(401).json({ error: 'Cuenta deshabilitada. Contacta al administrador.' });
        return;
      }

      const passwordOk = await bcrypt.compare(password, admin.password_hash);
      if (!passwordOk) {
        res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
        return;
      }

      await pool.query(
        'UPDATE admins SET last_login_at = NOW() WHERE id = $1',
        [admin.id]
      );

      const secret    = process.env.JWT_SECRET!;
      const expiresIn = (process.env.JWT_EXPIRES_IN ?? '8h') as string;
      const payload: JwtPayload = { id: admin.id, username: admin.username };
      const token = jwt.sign(payload, secret, { expiresIn } as jwt.SignOptions);

      const response: LoginResponse = { token, username: admin.username };
      res.status(200).json(response);

    } catch (err) {
      console.error('Error en POST /api/auth/login:', err);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }
);

router.post(
  '/logout',
  authMiddleware,
  async (_req: Request, res: Response): Promise<void> => {
    res.status(200).json({ message: 'Sesión cerrada correctamente.' });
  }
);

router.get(
  '/me',
  authMiddleware,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const result = await pool.query(
        `SELECT id, username, full_name, email, last_login_at, created_at
         FROM   admins
         WHERE  id = $1 AND is_active = TRUE`,
        [req.user!.id]
      );

      if (result.rows.length === 0) {
        res.status(404).json({ error: 'Administrador no encontrado.' });
        return;
      }

      res.status(200).json(result.rows[0]);
    } catch (err) {
      console.error('Error en GET /api/auth/me:', err);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }
);

export default router;
