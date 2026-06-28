export type AccessibilityMode = 'blind' | 'mute' | 'deaf';

export type AppScreen =
  | 'login'
  | 'admin'
  | 'select-mode'
  | 'accessibility';

export interface User {
  id: number;
  username: string;
  password: string;
  name: string;
  mode: AccessibilityMode | null;
  createdAt: string;
  isActive: boolean;
}

export interface AdminCredentials {
  username: string;
  password: string;
}

export interface CreateUserPayload {
  username: string;
  password: string;
  name: string;
  mode: AccessibilityMode | null;
}

export interface SpeechTranscript {
  id: string;
  text: string;
  timestamp: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
}

export interface NotificationState {
  type: 'success' | 'error' | 'info' | null;
  message: string;
}
