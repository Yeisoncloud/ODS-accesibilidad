/**
 * @component DeafMode
 * @description Modo para personas sordas: reconocimiento de voz a texto.
 * Sprint 3 – Historia: Como usuario sordo quiero hablar y ver el texto transcrito.
 */

import React from 'react';
import { useSpeechRecognition } from '../../../hooks/useSpeechRecognition';
import { Notification } from '../../../components/ui/Notification';
import { Button } from '../../../components/ui/Button';

export const DeafMode: React.FC = () => {
  const {
    isListening,
    liveTranscript,
    transcriptHistory,
    isSupported,
    error,
    startListening,
    stopListening,
    clearHistory,
  } = useSpeechRecognition();

  if (!isSupported) {
    return (
      <div style={{ padding: '2rem' }}>
        <Notification
          type="error"
          message="Tu navegador no soporta reconocimiento de voz. Por favor usa Google Chrome o Microsoft Edge."
        />
      </div>
    );
  }

  return (
    <section aria-label="Modo reconocimiento de voz">
      {/* Header */}
      <div
        style={{
          background: '#1a237e',
          color: 'white',
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <span role="img" aria-hidden="true" style={{ fontSize: 28 }}>
          👂
        </span>
        <div>
          <p style={{ fontWeight: 700, fontSize: 15, margin: 0 }}>
            Modo Reconocimiento de Voz
          </p>
          <p style={{ fontSize: 12, opacity: 0.85, margin: 0 }}>
            Habla y tu voz aparecerá como texto en pantalla
          </p>
        </div>
        {/* Indicador de estado */}
        <div
          role="status"
          aria-live="polite"
          aria-label={isListening ? 'Escuchando' : 'Micrófono en pausa'}
          style={{
            marginLeft: 'auto',
            background: isListening ? '#c62828' : 'rgba(255,255,255,0.15)',
            padding: '5px 12px',
            borderRadius: 20,
            fontSize: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: isListening ? 'white' : '#aaa',
              display: 'inline-block',
              animation: isListening ? 'pulse 1s infinite' : 'none',
            }}
          />
          {isListening ? 'Escuchando...' : 'En pausa'}
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>

      <div style={{ padding: '1rem 1.2rem' }}>
        {error && <Notification type="error" message={error} />}

        {/* Área de transcripción en vivo */}
        <div
          role="status"
          aria-live="assertive"
          aria-label="Transcripción en vivo"
          style={{
            background: '#f5f5f5',
            border: `2px solid ${isListening ? '#e53935' : '#c5cae9'}`,
            borderRadius: 10,
            padding: '1rem',
            minHeight: 80,
            marginBottom: 12,
            transition: 'border-color 0.3s',
          }}
        >
          {liveTranscript ? (
            <span style={{ fontSize: 17, color: '#1a237e', fontStyle: 'italic' }}>
              {liveTranscript}
              <span aria-hidden="true" style={{ animation: 'pulse 0.8s infinite', display: 'inline-block' }}>
                ⎸
              </span>
            </span>
          ) : (
            <span style={{ color: '#aaa', fontSize: 14 }}>
              {isListening
                ? '🎤 Habla ahora...'
                : 'Presiona el botón para comenzar a hablar'}
            </span>
          )}
        </div>

        {/* Controles */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          <Button
            fullWidth
            variant={isListening ? 'danger' : 'primary'}
            onClick={isListening ? stopListening : startListening}
            aria-pressed={isListening}
            style={{ fontSize: 14 }}
          >
            {isListening ? '⏹ Detener micrófono' : '🎤 Comenzar a hablar'}
          </Button>
          <Button
            variant="secondary"
            onClick={clearHistory}
            aria-label="Limpiar historial de transcripciones"
            style={{ padding: '10px 16px', whiteSpace: 'nowrap' }}
          >
            🗑 Limpiar
          </Button>
        </div>

        {/* Historial */}
        <section aria-label="Historial de transcripciones">
          <h3
            style={{
              background: '#e8eaf6',
              padding: '8px 14px',
              fontSize: 13,
              color: '#1a237e',
              fontWeight: 600,
              margin: 0,
              borderRadius: '8px 8px 0 0',
              border: '1px solid #c5cae9',
              borderBottom: 'none',
            }}
          >
            📝 Historial de transcripciones
          </h3>
          <div
            role="log"
            aria-live="polite"
            style={{
              maxHeight: 250,
              overflowY: 'auto',
              border: '1px solid #c5cae9',
              borderRadius: '0 0 8px 8px',
              padding: 8,
            }}
          >
            {transcriptHistory.length === 0 ? (
              <p
                style={{
                  color: '#aaa',
                  textAlign: 'center',
                  padding: '2rem',
                  fontSize: 13,
                  margin: 0,
                }}
              >
                ¡Empieza a hablar para ver las transcripciones!
              </p>
            ) : (
              transcriptHistory.map((item, i) => (
                <article
                  key={item.id}
                  style={{
                    padding: '8px 12px',
                    borderRadius: 8,
                    marginBottom: 6,
                    background: i === 0 ? '#e8eaf6' : '#fafafa',
                    borderLeft: `3px solid ${i === 0 ? '#3949ab' : '#ddd'}`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 3,
                    }}
                  >
                    <time
                      dateTime={item.timestamp}
                      style={{ fontSize: 11, color: '#888' }}
                    >
                      {item.timestamp}
                    </time>
                    {i === 0 && (
                      <span
                        style={{
                          fontSize: 10,
                          color: '#3949ab',
                          fontWeight: 700,
                          background: '#c5cae9',
                          padding: '2px 7px',
                          borderRadius: 10,
                        }}
                      >
                        Más reciente
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: 15, color: '#1a237e', margin: 0 }}>
                    {item.text}
                  </p>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </section>
  );
};
