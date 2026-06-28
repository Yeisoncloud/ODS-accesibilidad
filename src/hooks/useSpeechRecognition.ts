/**
 * @module useSpeechRecognition
 * @description Hook para reconocimiento de voz (Web Speech API).
 * Sprint 3 – Historia: Como usuario sordo quiero ver transcripciones de voz.
 */

import { useState, useRef, useCallback } from 'react';
import { SpeechTranscript } from '../types';

// Tipos mínimos para la Web Speech API (no incluidos en lib.dom estándar de CRA)
interface SpeechResult {
  readonly transcript: string;
  readonly confidence: number;
}

interface SpeechResultList {
  readonly length: number;
  readonly isFinal: boolean;
  item(index: number): SpeechResult;
  [index: number]: SpeechResult;
}

interface SpeechResultListCollection {
  readonly length: number;
  readonly resultIndex: number;
  readonly results: SpeechResultListCollection;
  [index: number]: SpeechResultList;
}

interface SpeechRecognitionResultEvent {
  readonly resultIndex: number;
  readonly results: { [index: number]: SpeechResultList; length: number };
}

interface SpeechRecognitionErr {
  readonly error: string;
}

interface ISpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErr) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface ISpeechRecognitionCtor {
  new (): ISpeechRecognition;
}

declare global {
  interface Window {
    SpeechRecognition?: ISpeechRecognitionCtor;
    webkitSpeechRecognition?: ISpeechRecognitionCtor;
  }
}

interface UseSpeechRecognitionReturn {
  isListening: boolean;
  liveTranscript: string;
  transcriptHistory: SpeechTranscript[];
  isSupported: boolean;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
  clearHistory: () => void;
}

export function useSpeechRecognition(): UseSpeechRecognitionReturn {
  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [transcriptHistory, setTranscriptHistory] = useState<SpeechTranscript[]>([]);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<ISpeechRecognition | null>(null);

  const SpeechRecognitionAPI =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const isSupported = !!SpeechRecognitionAPI;

  const startListening = useCallback(() => {
    if (!SpeechRecognitionAPI) {
      setError('Tu navegador no soporta reconocimiento de voz. Usa Chrome o Edge.');
      return;
    }
    setError(null);
    const recognition = new SpeechRecognitionAPI();
    recognition.lang = 'es-ES';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event: SpeechRecognitionResultEvent) => {
      let interimText = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += text;
        else interimText += text;
      }
      setLiveTranscript(finalText || interimText);
      if (finalText) {
        const entry: SpeechTranscript = {
          id: `${Date.now()}-${Math.random()}`,
          text: finalText.trim(),
          timestamp: new Date().toLocaleTimeString('es-CO', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
        };
        setTranscriptHistory((prev) => [entry, ...prev]);
        setLiveTranscript('');
      }
    };

    recognition.onerror = (event: SpeechRecognitionErr) => {
      setError(`Error de reconocimiento: ${event.error}`);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);
    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
  }, [SpeechRecognitionAPI]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const clearHistory = useCallback(() => {
    setTranscriptHistory([]);
    setLiveTranscript('');
  }, []);

  return {
    isListening,
    liveTranscript,
    transcriptHistory,
    isSupported,
    error,
    startListening,
    stopListening,
    clearHistory,
  };
}
