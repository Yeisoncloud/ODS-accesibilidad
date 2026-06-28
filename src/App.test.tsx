/**
 * @test App.test.tsx
 * @description Prueba de humo: verifica que la app renderiza sin errores.
 * Sprint 1 – Criterio básico: La pantalla de login se carga correctamente.
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renderiza la pantalla de login al iniciar', () => {
  render(<App />);
  expect(screen.getByText('Sistema de Accesibilidad')).toBeInTheDocument();
});

test('muestra el campo de usuario en el login', () => {
  render(<App />);
  expect(screen.getByLabelText('Usuario administrador')).toBeInTheDocument();
});

test('muestra el campo de contraseña en el login', () => {
  render(<App />);
  expect(screen.getByLabelText('Contraseña')).toBeInTheDocument();
});

test('muestra el botón de iniciar sesión', () => {
  render(<App />);
  expect(screen.getByText('Iniciar Sesión →')).toBeInTheDocument();
});
