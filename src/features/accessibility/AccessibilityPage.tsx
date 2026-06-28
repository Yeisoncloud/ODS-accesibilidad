/**
 * @component AccessibilityPage
 * @description Página contenedora que renderiza el modo de accesibilidad activo.
 */

import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { BlindMode } from './blind/BlindMode';
import { MuteMode } from './mute/MuteMode';
import { DeafMode } from './deaf/DeafMode';
import { Button } from '../../components/ui/Button';

export const AccessibilityPage: React.FC = () => {
  const { selectedMode, navigateTo } = useAppContext();

  const renderMode = () => {
    switch (selectedMode) {
      case 'blind':
        return <BlindMode />;
      case 'mute':
        return <MuteMode />;
      case 'deaf':
        return <DeafMode />;
      default:
        return (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
            Modo no seleccionado. Por favor regresa y elige uno.
          </p>
        );
    }
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#f5f6fa',
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          background: 'white',
          borderRadius: 12,
          margin: 12,
          overflow: 'hidden',
          boxShadow: '0 2px 12px rgba(0,0,0,.08)',
          border: '1px solid #e0e0e0',
        }}
      >
        {renderMode()}
      </div>

      <nav
        style={{ textAlign: 'center', marginTop: 8, paddingBottom: 12 }}
        aria-label="Navegación secundaria"
      >
        <Button
          variant="ghost"
          onClick={() => navigateTo('select-mode')}
          style={{ fontSize: 12, color: '#888' }}
        >
          ← Cambiar modo de accesibilidad
        </Button>
        <span style={{ color: '#ccc', margin: '0 8px' }} aria-hidden="true">
          |
        </span>
        <Button
          variant="ghost"
          onClick={() => navigateTo('login')}
          style={{ fontSize: 12, color: '#888' }}
        >
          Ir al panel admin
        </Button>
      </nav>
    </main>
  );
};
