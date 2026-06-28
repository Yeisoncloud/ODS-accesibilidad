/**
 * @test signLanguage.test.ts
 * @description Pruebas unitarias para la utilidad de lenguaje de señas.
 * Sprint 2 – Criterio de aceptación: El texto debe convertirse a señas correctamente.
 */

import { textToSign, getQuickWords } from '../../utils/signLanguage';

describe('textToSign', () => {
  it('convierte una palabra conocida a su emoji de seña', () => {
    expect(textToSign('hola')).toBe('👋');
  });

  it('convierte letras individuales a sus señas', () => {
    const result = textToSign('a');
    expect(result).toBe('🤟');
  });

  it('convierte una oración con palabras y letras', () => {
    const result = textToSign('hola bien');
    expect(result).toContain('👋');
    expect(result).toContain('👍');
  });

  it('retorna cadena vacía para texto vacío', () => {
    expect(textToSign('')).toBe('');
  });

  it('es insensible a mayúsculas', () => {
    expect(textToSign('HOLA')).toBe(textToSign('hola'));
  });
});

describe('getQuickWords', () => {
  it('retorna un arreglo no vacío', () => {
    expect(getQuickWords().length).toBeGreaterThan(0);
  });

  it('no incluye el espacio como palabra rápida', () => {
    expect(getQuickWords()).not.toContain(' ');
  });

  it('todas las palabras tienen al menos 2 caracteres', () => {
    getQuickWords().forEach((word) => {
      expect(word.length).toBeGreaterThanOrEqual(2);
    });
  });
});
