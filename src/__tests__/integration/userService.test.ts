/**
 * @test userService.test.ts
 * @description Pruebas de integración del servicio de usuarios.
 * Sprint 2 – Criterio: Admin puede crear y consultar usuarios.
 */

import { getUsers, createUser, deleteUser } from '../../services/userService';

describe('getUsers', () => {
  it('retorna la lista semilla de usuarios', async () => {
    const users = await getUsers();
    expect(users.length).toBeGreaterThanOrEqual(3);
  });

  it('los usuarios tienen las propiedades requeridas', async () => {
    const users = await getUsers();
    users.forEach((u) => {
      expect(u).toHaveProperty('id');
      expect(u).toHaveProperty('username');
      expect(u).toHaveProperty('name');
      expect(u).toHaveProperty('isActive');
    });
  });
});

describe('createUser', () => {
  it('crea un usuario con datos válidos', async () => {
    const result = await createUser({
      username: 'testuser_create',
      password: 'pass1234',
      name: 'Test User',
      mode: 'blind',
    });
    expect(result.error).toBeNull();
    expect(result.user).not.toBeNull();
    expect(result.user?.username).toBe('testuser_create');
  });

  it('retorna error para usuario duplicado', async () => {
    await createUser({
      username: 'dup_user',
      password: 'pass1234',
      name: 'Dup User',
      mode: 'mute',
    });
    const result = await createUser({
      username: 'dup_user',
      password: 'pass1234',
      name: 'Dup User 2',
      mode: 'mute',
    });
    expect(result.error).not.toBeNull();
    expect(result.user).toBeNull();
  });

  it('retorna error si la contraseña es muy corta', async () => {
    const result = await createUser({
      username: 'shortpass_user',
      password: '12',
      name: 'Short Pass',
      mode: null,
    });
    expect(result.error).not.toBeNull();
  });
});

describe('deleteUser', () => {
  it('elimina un usuario existente', async () => {
    const created = await createUser({
      username: 'to_delete',
      password: 'pass1234',
      name: 'To Delete',
      mode: null,
    });
    const deleted = await deleteUser(created.user!.id);
    expect(deleted).toBe(true);
  });

  it('retorna false para ID inexistente', async () => {
    const deleted = await deleteUser(99999);
    expect(deleted).toBe(false);
  });
});
