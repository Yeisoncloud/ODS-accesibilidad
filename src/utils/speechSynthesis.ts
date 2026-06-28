/**
 * @module speechSynthesis
 * @description Wrapper sobre la Web Speech Synthesis API.
 * Sprint 2 – Historia: Como usuario ciego quiero que se lean los textos.
 */

/**
 * Lee un texto en voz alta usando la API nativa del navegador.
 * @param text - Texto a leer
 * @param lang - Idioma (por defecto es-ES)
 * @param rate - Velocidad de lectura (0.1 – 10, por defecto 0.9)
 */
export function speakText(
  text: string,
  lang = 'es-ES',
  rate = 0.9
): void {
  if (!text.trim()) return;
  if (!window.speechSynthesis) {
    console.warn('Web Speech Synthesis API no disponible en este navegador.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

/**
 * Detiene la lectura en curso.
 */
export function stopSpeech(): void {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Verifica si la síntesis de voz está disponible.
 */
export function isSpeechSynthesisSupported(): boolean {
  return 'speechSynthesis' in window;
}
