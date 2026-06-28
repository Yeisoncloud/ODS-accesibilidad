/**
 * @component Notification
 * @description Componente reutilizable para mensajes de éxito/error/info.
 */

import React from 'react';

interface NotificationProps {
  type: 'success' | 'error' | 'info';
  message: string;
  onDismiss?: () => void;
}

const STYLES: Record<string, React.CSSProperties> = {
  success: { background: '#1a3a1e', color: '#56d364', border: '1px solid #238636' },
  error: { background: '#3d1c1c', color: '#ff7b7b', border: '1px solid #7f2020' },
  info: { background: '#1c2a3a', color: '#79c0ff', border: '1px solid #1f4e8a' },
};

const ICONS = { success: '✅', error: '⚠️', info: 'ℹ️' };

export const Notification: React.FC<NotificationProps> = ({
  type,
  message,
  onDismiss,
}) => {
  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        ...STYLES[type],
        padding: '9px 12px',
        borderRadius: 8,
        fontSize: 13,
        marginBottom: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
      }}
    >
      <span>
        {ICONS[type]} {message}
      </span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          aria-label="Cerrar notificación"
          style={{
            background: 'none',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            fontSize: 16,
            lineHeight: 1,
          }}
        >
          ×
        </button>
      )}
    </div>
  );
};
