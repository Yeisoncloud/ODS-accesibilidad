/**
 * @module signLanguage
 * @description Utilidad para mapear texto a emojis de lenguaje de señas.
 * Sprint 2 – Historia: Como usuario mudo quiero ver señas al escribir.
 */

export const SIGN_DICTIONARY: Record<string, string> = {
  // Alfabeto
  a: '🤟', b: '🤙', c: '👌', d: '☝️', e: '✊',
  f: '🤞', g: '👉', h: '🤘', i: '🤙', j: '✌️',
  k: '🤞', l: '🤙', m: '✋', n: '🤚', o: '👌',
  p: '👇', q: '👆', r: '✌️', s: '✊', t: '🤜',
  u: '✌️', v: '✌️', w: '🖖', x: '☝️', y: '🤙', z: '💅',
  // Palabras comunes en español
  hola: '👋',
  gracias: '🙏',
  'por favor': '🤲',
  sí: '👍',
  no: '👎',
  ayuda: '🆘',
  bien: '👍',
  mal: '👎',
  quiero: '🫵',
  amor: '❤️',
  casa: '🏠',
  agua: '💧',
  comida: '🍽️',
  trabajo: '💼',
  tiempo: '⏰',
  familia: '👨‍👩‍👧',
  amigo: '🤝',
  ' ': '   ',
};

/**
 * Convierte texto plano a una cadena de emojis de señas.
 * @param text - Texto a convertir
 * @returns Cadena de emojis representando las señas
 */
export function textToSign(text: string): string {
  const lower = text.toLowerCase();
  const words = lower.split(' ');
  let result = '';

  for (const word of words) {
    if (SIGN_DICTIONARY[word]) {
      result += SIGN_DICTIONARY[word] + ' ';
    } else {
      for (const char of word) {
        result += (SIGN_DICTIONARY[char] ?? char) + ' ';
      }
      result += '  ';
    }
  }

  return result.trim();
}

/**
 * Retorna las palabras frecuentes disponibles en el diccionario.
 */
export function getQuickWords(): string[] {
  return Object.keys(SIGN_DICTIONARY).filter(
    (k) => k.length > 1 && k !== ' '
  );
}
