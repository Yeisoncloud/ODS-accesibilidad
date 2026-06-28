/**
 * @module userHelpers
 * @description Funciones auxiliares para gestión de usuarios.
 */

import { AccessibilityMode, User, CreateUserPayload } from '../types';

export const MODE_LABELS: Record<AccessibilityMode, string> = {
  blind: '👁️ Visual',
  mute: '🤟 Muda/Mudo',
  deaf: '👂 Sordera',
};

export const MODE_DESCRIPTIONS: Record<AccessibilityMode, string> = {
  blind: 'Lectura en voz alta al pasar el cursor',
  mute: 'Lenguaje de señas al escribir',
  deaf: 'Transcripción de voz a texto',
};

export function getModeLabel(mode: AccessibilityMode | null): string {
  if (!mode) return '—';
  return MODE_LABELS[mode];
}

export function generateUserId(existingUsers: User[]): number {
  if (existingUsers.length === 0) return 1;
  return Math.max(...existingUsers.map((u) => u.id)) + 1;
}

export function createUserFromPayload(
  payload: CreateUserPayload,
  existingUsers: User[]
): User {
  return {
    id: generateUserId(existingUsers),
    username: payload.username.trim().toLowerCase(),
    password: payload.password,
    name: payload.name.trim(),
    mode: payload.mode,
    createdAt: new Date().toISOString().split('T')[0],
    isActive: true,
  };
}

export function validateCreateUserPayload(
  payload: CreateUserPayload,
  existingUsers: User[]
): string | null {
  if (!payload.name.trim()) return 'El nombre completo es obligatorio.';
  if (!payload.username.trim()) return 'El nombre de usuario es obligatorio.';
  if (payload.username.trim().length < 3)
    return 'El usuario debe tener al menos 3 caracteres.';
  if (!payload.password) return 'La contraseña es obligatoria.';
  if (payload.password.length < 4)
    return 'La contraseña debe tener al menos 4 caracteres.';
  const duplicate = existingUsers.find(
    (u) => u.username === payload.username.trim().toLowerCase()
  );
  if (duplicate) return 'El nombre de usuario ya existe.';
  return null;
}
