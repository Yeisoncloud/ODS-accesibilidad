/**
 * @component MuteMode
 * @description Modo para personas mudas: convierte texto a lenguaje de señas.
 * Sprint 3 – Historia: Como usuario mudo quiero ver señas al escribir.
 */

import React, { useState, useCallback } from 'react';
import { textToSign, getQuickWords } from '../../../utils/signLanguage';

interface Message {
  id: string;
  text: string;
  signs: string;
}

export const MuteMode: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [liveSign, setLiveSign] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const quickWords = getQuickWords().slice(0, 10);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setInputText(val);
      setLiveSign(textToSign(val));
    },
    []
  );

  const appendQuickWord = useCallback(
    (word: string) => {
      const newText = inputText ? `${inputText} ${word}` : word;
      setInputText(newText);
      setLiveSign(textToSign(newText));
    },
    [inputText]
  );

  const sendMessage = useCallback(() => {
    if (!inputText.trim()) return;
    const msg: Message = {
      id: `${Date.now()}`,
      text: inputText.trim(),
      signs: textToSign(inputText.trim()),
    };
    setMessages((prev) => [...prev, msg]);
    setInputText('');
    setLiveSign('');
  }, [inputText]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') sendMessage();
    },
    [sendMessage]
  );

  return (
    <section aria-label="Modo lenguaje de señas">
      {/* Header */}
      <div
        style={{
          background: '#1b5e20',
          color: 'white',
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <span role="img" aria-hidden="true" style={{ fontSize: 28 }}>
          🤟
        </span>
        <div>
          <p style={{ fontWeight: 700, fontSize: 15, margin: 0 }}>
            Modo Lenguaje de Señas
          </p>
          <p style={{ fontSize: 12, opacity: 0.85, margin: 0 }}>
            Escribe y ve las señas en tiempo real
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 0 }}>
        {/* Panel izquierdo: chat */}
        <div
          style={{
            flex: 1,
            padding: '1rem',
            borderRight: '1px solid #e0e0e0',
          }}
        >
          {/* Palabras rápidas */}
          <div style={{ marginBottom: 12 }}>
            <p
              style={{
                fontSize: 11,
                color: '#555',
                fontWeight: 700,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}
            >
              Palabras rápidas:
            </p>
            <div
              role="group"
              aria-label="Palabras de acceso rápido"
              style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}
            >
              {quickWords.map((word) => (
                <button
                  key={word}
                  onClick={() => appendQuickWord(word)}
                  aria-label={`Agregar: ${word}`}
                  style={{
                    background: '#e8f5e9',
                    border: '1px solid #a5d6a7',
                    color: '#1b5e20',
                    padding: '4px 10px',
                    borderRadius: 20,
                    fontSize: 12,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          {/* Historial de mensajes */}
          <div
            role="log"
            aria-label="Historial de mensajes con señas"
            aria-live="polite"
            style={{
              background: '#f9f9f9',
              border: '1px solid #e0e0e0',
              borderRadius: 10,
              minHeight: 180,
              maxHeight: 220,
              padding: 10,
              overflowY: 'auto',
              marginBottom: 10,
            }}
          >
            {messages.length === 0 ? (
              <p
                style={{
                  color: '#bbb',
                  textAlign: 'center',
                  marginTop: 50,
                  fontSize: 13,
                }}
              >
                Envía un mensaje para ver las señas
              </p>
            ) : (
              messages.map((msg) => (
                <article
                  key={msg.id}
                  style={{
                    background: '#f0f7f2',
                    borderRadius: 8,
                    padding: '8px 12px',
                    marginBottom: 6,
                    borderLeft: '3px solid #2e7d32',
                  }}
                >
                  <p style={{ fontSize: 14, color: '#1b5e20', margin: '0 0 4px' }}>
                    {msg.text}
                  </p>
                  <p
                    aria-label={`Señas para: ${msg.text}`}
                    style={{ fontSize: 24, letterSpacing: 4, margin: 0, lineHeight: 1.5 }}
                  >
                    {msg.signs}
                  </p>
                </article>
              ))
            )}
          </div>

          {/* Input */}
          <div style={{ display: 'flex', gap: 8 }}>
            <label htmlFor="mute-input" style={{ display: 'none' }}>
              Escribe tu mensaje
            </label>
            <input
              id="mute-input"
              value={inputText}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="Escribe aquí... (Enter para enviar)"
              style={{
                flex: 1,
                padding: '10px 12px',
                border: '1px solid #c8e6c9',
                borderRadius: 8,
                fontSize: 14,
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
            <button
              onClick={sendMessage}
              aria-label="Enviar mensaje"
              style={{
                background: '#2e7d32',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                padding: '10px 16px',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Enviar 🤟
            </button>
          </div>
        </div>

        {/* Panel derecho: vista previa */}
        <aside
          aria-label="Vista previa en señas"
          style={{ width: 200, padding: '1rem' }}
        >
          <p
            style={{
              fontSize: 11,
              color: '#555',
              fontWeight: 700,
              marginBottom: 8,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}
          >
            Vista previa:
          </p>
          <div
            style={{
              background: '#f9fdf9',
              border: '1px solid #c8e6c9',
              borderRadius: 10,
              padding: 12,
              minHeight: 160,
              marginBottom: 12,
            }}
          >
            {inputText ? (
              <>
                <p style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Texto:</p>
                <p
                  style={{
                    fontSize: 13,
                    color: '#333',
                    marginBottom: 10,
                    wordBreak: 'break-word',
                  }}
                >
                  {inputText}
                </p>
                <p style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Señas:</p>
                <p
                  style={{
                    fontSize: 26,
                    letterSpacing: 4,
                    lineHeight: 1.8,
                    wordBreak: 'break-word',
                    margin: 0,
                  }}
                  aria-live="polite"
                  aria-label={`Señas: ${liveSign}`}
                >
                  {liveSign}
                </p>
              </>
            ) : (
              <p
                style={{
                  color: '#bbb',
                  textAlign: 'center',
                  marginTop: 40,
                  fontSize: 12,
                }}
              >
                Empieza a escribir...
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
};
