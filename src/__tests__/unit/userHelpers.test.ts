/**
 * @test userHelpers.test.ts
 * @description Pruebas unitarias para helpers de usuarios.
 * Sprint 2 – Criterios de validación de formularios.
 */

import {
  validateCreateUserPayload,
  createUserFromPayload,
  generateUserId,
  getModeLabel,
} from '../../utils/userHelpers';
import { User, CreateUserPayload } from '../../types';

const MOCK_USERS: User[] = [
  {
    id: 1,
    username: 'maria',
    password: '1234',
    name: 'María García',
    mode: 'blind',
    createdAt: '2025-01-10',
    isActive: true,
  },
];

const VALID_PAYLOAD: CreateUserPayload = {
  username: 'nuevo',
  password: 'pass123',
  name: 'Nuevo Usuario',
  mode: 'deaf',
};

describe('validateCreateUserPayload', () => {
  it('retorna null para un payload válido', () => {
    expect(validateCreateUserPayload(VALID_PAYLOAD, MOCK_USERS)).toBeNull();
  });

  it('retorna error si el nombre está vacío', () => {
    const payload = { ...VALID_PAYLOAD, name: '' };
    expect(validateCreateUserPayload(payload, MOCK_USERS)).not.toBeNull();
  });

  it('retorna error si el usuario está vacío', () => {
    const payload = { ...VALID_PAYLOAD, username: '' };
    expect(validateCreateUserPayload(payload, MOCK_USERS)).not.toBeNull();
  });

  it('retorna error si la contraseña es muy corta', () => {
    const payload = { ...VALID_PAYLOAD, password: '12' };
    expect(validateCreateUserPayload(payload, MOCK_USERS)).not.toBeNull();
  });

  it('retorna error si el usuario ya existe', () => {
    const payload = { ...VALID_PAYLOAD, username: 'maria' };
    expect(validateCreateUserPayload(payload, MOCK_USERS)).not.toBeNull();
  });

  it('retorna error si el nombre de usuario tiene menos de 3 caracteres', () => {
    const payload = { ...VALID_PAYLOAD, username: 'ab' };
    expect(validateCreateUserPayload(payload, MOCK_USERS)).not.toBeNull();
  });
});

describe('generateUserId', () => {
  it('retorna 1 cuando no hay usuarios', () => {
    expect(generateUserId([])).toBe(1);
  });

  it('retorna el siguiente ID al máximo existente', () => {
    expect(generateUserId(MOCK_USERS)).toBe(2);
  });
});

describe('createUserFromPayload', () => {
  it('crea un usuario con los datos correctos', () => {
    const user = createUserFromPayload(VALID_PAYLOAD, MOCK_USERS);
    expect(user.username).toBe('nuevo');
    expect(user.name).toBe('Nuevo Usuario');
    expect(user.mode).toBe('deaf');
    expect(user.isActive).toBe(true);
    expect(user.id).toBe(2);
  });
});

describe('getModeLabel', () => {
  it('retorna etiqueta para modo blind', () => {
    expect(getModeLabel('blind')).toContain('Visual');
  });

  it('retorna — para modo null', () => {
    expect(getModeLabel(null)).toBe('—');
  });
});
