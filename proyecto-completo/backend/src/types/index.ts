// ============================================================
// src/types/index.ts — Contratos TypeScript del backend
// ============================================================

export type AccessibilityMode = 'blind' | 'mute' | 'deaf';

export interface DbUser {
  id:            number;
  username:      string;
  password_hash: string;
  name:          string;
  mode:          AccessibilityMode | null;
  is_active:     boolean;
  created_at:    string;
  created_by:    number | null;
}

export interface PublicUser {
  id:         number;
  username:   string;
  name:       string;
  mode:       AccessibilityMode | null;
  is_active:  boolean;
  created_at: string;
}

export interface DbAdmin {
  id:            number;
  username:      string;
  password_hash: string;
  full_name:     string | null;
  is_active:     boolean;
  last_login_at: string | null;
  created_at:    string;
}

export interface JwtPayload {
  id:       number;
  username: string;
  iat?:     number;
  exp?:     number;
}

export interface CreateUserPayload {
  username: string;
  password: string;
  name:     string;
  mode:     AccessibilityMode | null;
}

export interface LoginResponse {
  token:    string;
  username: string;
}

export interface UserResponse {
  user:  PublicUser | null;
  error: string | null;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
