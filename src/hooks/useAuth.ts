/**
 * @module useAuth
 * @description Hook de autenticación del administrador.
 * Sprint 1 – Historia: Como admin quiero iniciar sesión de forma segura.
 */

import { useState, useCallback } from 'react';
import { AdminCredentials } from '../types';
import { loginAdmin, logoutAdmin } from '../services/authService';
import { useAppContext } from '../context/AppContext';

interface UseAuthReturn {
  isLoading: boolean;
  error: string | null;
  handleLogin: (credentials: AdminCredentials) => Promise<void>;
  handleLogout: () => Promise<void>;
}

export function useAuth(): UseAuthReturn {
  const { setAuth, logout } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = useCallback(
    async (credentials: AdminCredentials) => {
      setIsLoading(true);
      setError(null);
      try {
        const authState = await loginAdmin(credentials);
        if (authState.isAuthenticated) {
          setAuth(authState);
        } else {
          setError('Usuario o contraseña incorrectos.');
        }
      } catch {
        setError('Error de conexión. Intente de nuevo.');
      } finally {
        setIsLoading(false);
      }
    },
    [setAuth]
  );

  const handleLogout = useCallback(async () => {
    setIsLoading(true);
    try {
      await logoutAdmin();
      logout();
    } finally {
      setIsLoading(false);
    }
  }, [logout]);

  return { isLoading, error, handleLogin, handleLogout };
}
