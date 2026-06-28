/**
 * @component BlindMode
 * @description Modo para personas ciegas: lectura en voz alta al hacer hover.
 * Sprint 3 – Historia: Como usuario ciego quiero que el sistema lea los textos
 * al pasar el cursor por encima de ellos.
 */

import React, { useState, useRef, useCallback } from 'react';
import { speakText } from '../../../utils/speechSynthesis';

interface SpeakableProps {
  text: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  isActive?: boolean;
  as?: string;
  onClick?: () => void;
}

const Speakable: React.FC<SpeakableProps> = ({
  text,
  children,
  style,
  isActive,
  as: Tag = 'span',
  onClick,
}) => {
  const [hovered, setHovered] = useState(false);
  const lastRef = useRef('');

  const handleMouseEnter = useCallback(() => {
    setHovered(true);
    if (lastRef.current !== text) {
      lastRef.current = text;
      speakText(text);
    }
  }, [text]);

  const handleMouseLeave = useCallback(() => setHovered(false), []);

  return React.createElement(
    Tag,
    {
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onClick,
      title: `Leer: ${text}`,
      style: {
        ...style,
        background: hovered || isActive ? '#1f4e8a' : style?.background ?? 'transparent',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'background 0.2s',
      },
    },
    children
  );
};

export const BlindMode: React.FC = () => {
  const [activeNav, setActiveNav] = useState('Inicio');

  const NAV_ITEMS = [
    '🏠 Inicio', '👤 Mi Perfil', '⚙️ Configuración',
    '❓ Ayuda', '📋 Tareas', '🚪 Cerrar Sesión',
  ];

  const SAMPLE_WORDS = [
    'Bienvenido', 'al', 'sistema', 'de', 'accesibilidad',
    'visual.', 'Pasa', 'el', 'cursor', 'sobre', 'cualquier',
    'palabra', 'para', 'escucharla', 'en', 'voz', 'alta.',
  ];

  const ACTION_BUTTONS = [
    { label: '📖 Leer página completa', action: 'Leer toda la página completa' },
    { label: '⏸ Pausar lectura', action: 'Lectura pausada' },
    { label: '⏩ Velocidad alta', action: 'Velocidad aumentada' },
    { label: '🔡 Fuente mayor', action: 'Fuente aumentada' },
  ];

  return (
    <section aria-label="Modo accesibilidad visual" style={{ background: '#0d1117' }}>
      <div style={{ background: '#161b22', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #30363d' }}>
        <span style={{ fontSize: 28 }}>👁️</span>
        <div>
          <p style={{ color: '#f0f6fc', fontWeight: 700, fontSize: 15, margin: 0 }}>Modo Accesibilidad Visual</p>
          <p style={{ color: '#8b949e', fontSize: 12, margin: 0 }}>Pasa el cursor sobre cualquier elemento para escucharlo</p>
        </div>
      </div>

      <div style={{ display: 'flex' }}>
        <nav aria-label="Menú principal" style={{ width: 180, background: '#0d1117', borderRight: '1px solid #21262d' }}>
          {NAV_ITEMS.map((label) => (
            <Speakable
              key={label}
              text={label}
              as="div"
              isActive={activeNav === label}
              onClick={() => setActiveNav(label)}
              style={{
                padding: '10px 16px',
                color: '#8b949e',
                fontSize: 13,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                borderLeft: activeNav === label ? '3px solid #58a6ff' : '3px solid transparent',
              }}
            >
              {label}
            </Speakable>
          ))}
        </nav>

        <main style={{ flex: 1, padding: '1.5rem' }}>
          <div style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: 10, padding: '1rem 1.2rem', marginBottom: 14 }}>
            <Speakable text="Texto de demostración" as="h2" style={{ color: '#79c0ff', marginBottom: 10, fontSize: 15 }}>
              Texto de demostración
            </Speakable>
            <p style={{ lineHeight: 2, display: 'flex', flexWrap: 'wrap', gap: 6, margin: 0 }}>
              {SAMPLE_WORDS.map((word, i) => (
                <Speakable key={`${word}-${i}`} text={word} style={{ color: '#c9d1d9', padding: '2px 5px', borderRadius: 4, fontSize: 15 }}>
                  {word}
                </Speakable>
              ))}
            </p>
          </div>

          <div role="group" aria-label="Controles de lectura" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {ACTION_BUTTONS.map(({ label, action }) => (
              <Speakable
                key={label}
                text={label}
                as="button"
                onClick={() => speakText(action)}
                style={{
                  background: '#1c2128',
                  border: '1px solid #30363d',
                  color: '#c9d1d9',
                  padding: '10px',
                  borderRadius: 8,
                  fontSize: 13,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                {label}
              </Speakable>
            ))}
          </div>
        </main>
      </div>
    </section>
  );
};
