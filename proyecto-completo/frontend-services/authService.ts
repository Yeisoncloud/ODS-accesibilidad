// ============================================================
// FRONTEND: src/services/authService.ts
// REEMPLAZAR todo el contenido del archivo existente por este.
// ============================================================

import { AdminCredentials, AuthState } from '../types';

const API = process.env.REACT_APP_API_URL ?? 'http://localhost:3001';

export async function loginAdmin(
  credentials: AdminCredentials
): Promise<AuthState> {
  try {
    const response = await fetch(`${API}/api/auth/login`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(credentials),
    });

    if (!response.ok) {
      return { isAuthenticated: false, username: null };
    }

    const data = await response.json() as { token: string; username: string };
    localStorage.setItem('token', data.token);
    return { isAuthenticated: true, username: data.username };

  } catch {
    console.error('Error de conexión: verifica que el backend esté corriendo en el puerto 3001');
    return { isAuthenticated: false, username: null };
  }
}

export async function logoutAdmin(): Promise<void> {
  try {
    const token = localStorage.getItem('token');
    if (token) {
      await fetch(`${API}/api/auth/logout`, {
        method:  'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    }
  } catch {
    // ignorar error de red al hacer logout
  } finally {
    localStorage.removeItem('token');
  }
}
