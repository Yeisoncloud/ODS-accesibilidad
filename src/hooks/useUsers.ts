/**
 * @module useUsers
 * @description Hook para gestión CRUD de usuarios.
 * Sprint 2 – Historia: Como admin quiero crear y listar usuarios.
 */

import { useState, useEffect, useCallback } from 'react';
import { User, CreateUserPayload } from '../types';
import { getUsers, createUser, deleteUser } from '../services/userService';

interface UseUsersReturn {
  users: User[];
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
  handleCreateUser: (payload: CreateUserPayload) => Promise<boolean>;
  handleDeleteUser: (id: number) => Promise<void>;
  clearMessages: () => void;
  refreshUsers: () => Promise<void>;
}

export function useUsers(): UseUsersReturn {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const refreshUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch {
      setError('Error al cargar usuarios.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUsers();
  }, [refreshUsers]);

  const handleCreateUser = useCallback(
    async (payload: CreateUserPayload): Promise<boolean> => {
      setIsLoading(true);
      setError(null);
      setSuccessMessage(null);
      try {
        const result = await createUser(payload);
        if (result.error) {
          setError(result.error);
          return false;
        }
        setSuccessMessage('Usuario creado exitosamente.');
        await refreshUsers();
        return true;
      } catch {
        setError('Error al crear usuario.');
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [refreshUsers]
  );

  const handleDeleteUser = useCallback(
    async (id: number) => {
      setIsLoading(true);
      try {
        await deleteUser(id);
        await refreshUsers();
        setSuccessMessage('Usuario eliminado.');
      } catch {
        setError('Error al eliminar usuario.');
      } finally {
        setIsLoading(false);
      }
    },
    [refreshUsers]
  );

  const clearMessages = useCallback(() => {
    setError(null);
    setSuccessMessage(null);
  }, []);

  return {
    users,
    isLoading,
    error,
    successMessage,
    handleCreateUser,
    handleDeleteUser,
    clearMessages,
    refreshUsers,
  };
}
