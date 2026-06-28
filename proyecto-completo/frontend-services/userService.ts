// ============================================================
// FRONTEND: src/services/userService.ts
// REEMPLAZAR todo el contenido del archivo existente por este.
// ============================================================

import { User, CreateUserPayload } from '../types';

const API = process.env.REACT_APP_API_URL ?? 'http://localhost:3001';

const authHeaders = (): HeadersInit => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token') ?? ''}`,
});

export async function getUsers(): Promise<User[]> {
  try {
    const response = await fetch(`${API}/api/users`, { headers: authHeaders() });
    if (!response.ok) return [];
    return response.json() as Promise<User[]>;
  } catch {
    console.error('Error al obtener usuarios');
    return [];
  }
}

export async function createUser(
  payload: CreateUserPayload
): Promise<{ user: User | null; error: string | null }> {
  try {
    const response = await fetch(`${API}/api/users`, {
      method:  'POST',
      headers: authHeaders(),
      body:    JSON.stringify(payload),
    });
    return response.json();
  } catch {
    return { user: null, error: 'Error de red. Verifica que el backend esté corriendo.' };
  }
}

export async function deleteUser(id: number): Promise<boolean> {
  try {
    const response = await fetch(`${API}/api/users/${id}`, {
      method:  'DELETE',
      headers: authHeaders(),
    });
    return response.ok;
  } catch {
    return false;
  }
}
