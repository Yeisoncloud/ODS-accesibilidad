/**
 * @component LoginPage
 * @description Pantalla de inicio de sesión del administrador.
 * Sprint 1 – Historia: Como admin quiero iniciar sesión con usuario y contraseña.
 *
 * Criterios de aceptación:
 * ✅ Muestra formulario con usuario y contraseña
 * ✅ Valida credenciales contra el servicio de autenticación
 * ✅ Muestra error si las credenciales son incorrectas
 * ✅ Redirige al panel admin si son correctas
 * ✅ Permite acceso como usuario sin credenciales admin
 */

import React, { useState, FormEvent } from 'react';
import { useAppContext } from '../../context/AppContext';
import { useAuth } from '../../hooks/useAuth';
import { FormField } from '../../components/ui/FormField';
import { Button } from '../../components/ui/Button';
import { Notification } from '../../components/ui/Notification';

export const LoginPage: React.FC = () => {
  const { navigateTo, auth } = useAppContext();
  const { handleLogin, isLoading, error } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Redirigir si ya está autenticado
  React.useEffect(() => {
    if (auth.isAuthenticated) {
      navigateTo('admin');
    }
  }, [auth.isAuthenticated, navigateTo]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await handleLogin({ username, password });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0d1117',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <main
        style={{
          background: '#161b22',
          border: '1px solid #30363d',
          borderRadius: 14,
          padding: '2rem',
          width: '100%',
          maxWidth: 380,
          boxShadow: '0 8px 32px rgba(0,0,0,.5)',
        }}
      >
        {/* Logo y título */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span role="img" aria-label="accesibilidad" style={{ fontSize: 48 }}>
            ♿
          </span>
          <h1
            style={{ color: '#f0f6fc', margin: '8px 0 4px', fontSize: 20, fontWeight: 700 }}
          >
            Sistema de Accesibilidad
          </h1>
          <p style={{ color: '#8b949e', margin: 0, fontSize: 13 }}>
            Panel de Administración
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} noValidate>
          <FormField
            id="login-username"
            label="Usuario administrador"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
            autoComplete="username"
            required
          />
          <FormField
            id="login-password"
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />

          {error && <Notification type="error" message={error} />}

          <Button type="submit" fullWidth isLoading={isLoading}>
            Iniciar Sesión →
          </Button>
        </form>

        {/* Credenciales demo */}
        <div
          style={{
            marginTop: '1rem',
            padding: 10,
            background: '#1c2128',
            borderRadius: 8,
            fontSize: 12,
            color: '#8b949e',
            textAlign: 'center',
          }}
        >
          Demo:{' '}
          <strong style={{ color: '#58a6ff' }}>admin</strong> /{' '}
          <strong style={{ color: '#58a6ff' }}>admin123</strong>
        </div>

        {/* Acceso usuario */}
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <Button
            variant="ghost"
            onClick={() => navigateTo('select-mode')}
            style={{ fontSize: 13 }}
          >
            Ingresar como usuario →
          </Button>
        </div>
      </main>
    </div>
  );
};
