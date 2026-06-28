/**
 * @test authService.test.ts
 * @description Pruebas de integración del servicio de autenticación.
 * Sprint 1 – Criterio: Las credenciales correctas autentican al admin.
 */

import { loginAdmin, logoutAdmin } from '../../services/authService';

describe('loginAdmin', () => {
  it('autentica con credenciales correctas', async () => {
    const result = await loginAdmin({ username: 'admin', password: 'admin123' });
    expect(result.isAuthenticated).toBe(true);
    expect(result.username).toBe('admin');
  });

  it('rechaza credenciales incorrectas', async () => {
    const result = await loginAdmin({ username: 'admin', password: 'wrongpass' });
    expect(result.isAuthenticated).toBe(false);
    expect(result.username).toBeNull();
  });

  it('rechaza usuario inexistente', async () => {
    const result = await loginAdmin({ username: 'hacker', password: 'admin123' });
    expect(result.isAuthenticated).toBe(false);
  });
});

describe('logoutAdmin', () => {
  it('resuelve sin errores', async () => {
    await expect(logoutAdmin()).resolves.toBeUndefined();
  });
});
