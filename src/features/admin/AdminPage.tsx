/**
 * @component AdminPage
 * @description Panel de administración con lista y creación de usuarios.
 * Sprint 2 – Historia: Como admin quiero gestionar usuarios desde un panel.
 */

import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { useAuth } from '../../hooks/useAuth';
import { useUsers } from '../../hooks/useUsers';
import { UserTable } from './UserTable';
import { CreateUserForm } from './CreateUserForm';
import { AppShell, PageHeader } from '../../components/layout/AppShell';
import { Button } from '../../components/ui/Button';

type AdminTab = 'list' | 'create';

export const AdminPage: React.FC = () => {
  const { navigateTo } = useAppContext();
  const { handleLogout, isLoading: logoutLoading } = useAuth();
  const {
    users,
    isLoading,
    error,
    successMessage,
    handleCreateUser,
    handleDeleteUser,
    clearMessages,
  } = useUsers();

  const [activeTab, setActiveTab] = useState<AdminTab>('list');

  const tabs: { key: AdminTab; label: string }[] = [
    { key: 'list', label: `👥 Usuarios (${users.length})` },
    { key: 'create', label: '➕ Crear usuario' },
  ];

  return (
    <AppShell>
      <PageHeader
        icon="♿"
        title="Panel de Administración"
        subtitle="Gestión de usuarios del sistema de accesibilidad"
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => navigateTo('select-mode')}
              style={{ fontSize: 12, padding: '7px 12px' }}
            >
              Ver modos
            </Button>
            <Button
              variant="secondary"
              isLoading={logoutLoading}
              onClick={handleLogout}
              style={{ fontSize: 12, padding: '7px 12px' }}
            >
              Cerrar sesión
            </Button>
          </>
        }
      />

      <div style={{ padding: '1.2rem' }}>
        {/* Tabs */}
        <nav
          role="tablist"
          aria-label="Secciones del panel"
          style={{ display: 'flex', gap: 7, marginBottom: '1.2rem' }}
        >
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              role="tab"
              aria-selected={activeTab === key}
              onClick={() => setActiveTab(key)}
              style={{
                padding: '7px 16px',
                borderRadius: 7,
                border: '1px solid #30363d',
                background: activeTab === key ? '#238636' : '#21262d',
                color: activeTab === key ? 'white' : '#c9d1d9',
                fontSize: 13,
                fontWeight: activeTab === key ? 600 : 400,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Contenido de tabs */}
        <div
          role="tabpanel"
          style={{
            background: '#161b22',
            border: '1px solid #30363d',
            borderRadius: 10,
            overflow: 'hidden',
          }}
        >
          {activeTab === 'list' ? (
            <UserTable
              users={users}
              onDelete={handleDeleteUser}
              isLoading={isLoading}
            />
          ) : (
            <div style={{ padding: '1.2rem' }}>
              <CreateUserForm
                onSubmit={handleCreateUser}
                isLoading={isLoading}
                error={error}
                successMessage={successMessage}
                onClearMessages={clearMessages}
              />
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};
