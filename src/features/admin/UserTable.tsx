/**
 * @component UserTable
 * @description Tabla de usuarios con opciones de eliminación.
 */

import React from 'react';
import { User } from '../../types';
import { getModeLabel } from '../../utils/userHelpers';
import { Button } from '../../components/ui/Button';

interface UserTableProps {
  users: User[];
  onDelete: (id: number) => void;
  isLoading: boolean;
}

const MODE_COLORS: Record<string, { bg: string; color: string }> = {
  blind: { bg: '#1c2a3a', color: '#79c0ff' },
  mute: { bg: '#1a2e20', color: '#56d364' },
  deaf: { bg: '#1a2040', color: '#a371f7' },
};

export const UserTable: React.FC<UserTableProps> = ({
  users,
  onDelete,
  isLoading,
}) => {
  if (users.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '3rem',
          color: '#8b949e',
          fontSize: 14,
        }}
      >
        No hay usuarios registrados aún.
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table
        role="table"
        aria-label="Lista de usuarios"
        style={{ width: '100%', borderCollapse: 'collapse' }}
      >
        <thead>
          <tr style={{ background: '#1c2128' }}>
            {['ID', 'Nombre', 'Usuario', 'Accesibilidad', 'Creado', 'Acciones'].map(
              (h) => (
                <th
                  key={h}
                  scope="col"
                  style={{
                    padding: '9px 12px',
                    color: '#8b949e',
                    fontSize: 11,
                    fontWeight: 600,
                    textAlign: 'left',
                    borderBottom: '1px solid #30363d',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  {h}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => {
            const modeStyle = user.mode
              ? MODE_COLORS[user.mode]
              : { bg: '#21262d', color: '#8b949e' };

            return (
              <tr
                key={user.id}
                style={{
                  borderBottom:
                    i < users.length - 1 ? '1px solid #21262d' : 'none',
                }}
              >
                <td style={{ padding: '10px 12px', color: '#8b949e', fontSize: 12 }}>
                  #{user.id}
                </td>
                <td
                  style={{
                    padding: '10px 12px',
                    color: '#f0f6fc',
                    fontSize: 13,
                    fontWeight: 500,
                  }}
                >
                  {user.name}
                </td>
                <td style={{ padding: '10px 12px', color: '#58a6ff', fontSize: 12 }}>
                  @{user.username}
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <span
                    style={{
                      background: modeStyle.bg,
                      color: modeStyle.color,
                      padding: '3px 9px',
                      borderRadius: 20,
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {getModeLabel(user.mode)}
                  </span>
                </td>
                <td style={{ padding: '10px 12px', color: '#8b949e', fontSize: 12 }}>
                  {user.createdAt}
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <Button
                    variant="danger"
                    isLoading={isLoading}
                    onClick={() => onDelete(user.id)}
                    aria-label={`Eliminar usuario ${user.name}`}
                    style={{ padding: '4px 10px', fontSize: 11 }}
                  >
                    Eliminar
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
