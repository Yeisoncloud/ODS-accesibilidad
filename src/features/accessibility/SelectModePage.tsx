/**
 * @component SelectModePage
 * @description Pantalla de selección del modo de accesibilidad.
 * Sprint 3 – Historia: Como usuario quiero elegir mi tipo de discapacidad.
 */

import React from 'react';
import { AccessibilityMode } from '../../types';
import { useAppContext } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';

interface ModeOption {
  mode: AccessibilityMode;
  icon: string;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

const MODE_OPTIONS: ModeOption[] = [
  {
    mode: 'blind',
    icon: '👁️',
    title: 'Soy ciego/a',
    description:
      'Al pasar el cursor sobre cualquier texto o botón, el sistema lo leerá en voz alta automáticamente.',
    color: '#1565c0',
    bgColor: '#e3f2fd',
    borderColor: '#bbdefb',
  },
  {
    mode: 'mute',
    icon: '🤟',
    title: 'Soy mudo/a',
    description:
      'Al escribir texto aparecerán los emojis de lenguaje de señas correspondientes en tiempo real.',
    color: '#2e7d32',
    bgColor: '#e8f5e9',
    borderColor: '#c8e6c9',
  },
  {
    mode: 'deaf',
    icon: '👂',
    title: 'Soy sordo/a',
    description:
      'Habla por el micrófono y el sistema transcribirá tu voz a texto automáticamente.',
    color: '#4527a0',
    bgColor: '#ede7f6',
    borderColor: '#d1c4e9',
  },
];

export const SelectModePage: React.FC = () => {
  const { navigateTo, setSelectedMode } = useAppContext();

  const handleSelectMode = (mode: AccessibilityMode) => {
    setSelectedMode(mode);
    navigateTo('accessibility');
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#f5f6fa',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* Encabezado */}
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <span role="img" aria-label="accesibilidad" style={{ fontSize: 52 }}>
          ♿
        </span>
        <h1 style={{ margin: '10px 0 6px', fontSize: 24, color: '#111' }}>
          ¿Cómo podemos ayudarte?
        </h1>
        <p style={{ color: '#666', margin: 0, fontSize: 14 }}>
          Selecciona tu tipo de accesibilidad para personalizar la experiencia
        </p>
      </div>

      {/* Tarjetas de modos */}
      <div
        role="list"
        aria-label="Opciones de accesibilidad"
        style={{
          display: 'flex',
          gap: '1.5rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '2rem',
        }}
      >
        {MODE_OPTIONS.map((opt) => (
          <article
            key={opt.mode}
            role="listitem"
            style={{
              width: 210,
              background: opt.bgColor,
              border: `2px solid ${opt.borderColor}`,
              borderRadius: 16,
              padding: '1.8rem 1.4rem',
              textAlign: 'center',
            }}
          >
            <span role="img" aria-hidden="true" style={{ fontSize: 50 }}>
              {opt.icon}
            </span>
            <h2
              style={{
                color: opt.color,
                margin: '12px 0 8px',
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              {opt.title}
            </h2>
            <p style={{ color: '#555', fontSize: 13, lineHeight: 1.6, margin: '0 0 1rem' }}>
              {opt.description}
            </p>
            <button
              onClick={() => handleSelectMode(opt.mode)}
              style={{
                background: opt.color,
                color: 'white',
                border: 'none',
                borderRadius: 8,
                padding: '9px 20px',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
                width: '100%',
              }}
            >
              Seleccionar
            </button>
          </article>
        ))}
      </div>

      <Button variant="secondary" onClick={() => navigateTo('login')}>
        ← Volver al inicio
      </Button>
    </main>
  );
};
