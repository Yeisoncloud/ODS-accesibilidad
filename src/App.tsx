/**
 * @component App
 * @description Componente raíz. Enruta a las pantallas según el estado de la app.
 *
 * Arquitectura por features (Scrum/Clean Architecture):
 * ├── auth/         → Sprint 1: Autenticación admin
 * ├── admin/        → Sprint 2: CRUD de usuarios
 * └── accessibility/→ Sprint 3: Modos ciego/mudo/sordo
 */

import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { LoginPage } from './features/auth/LoginPage';
import { AdminPage } from './features/admin/AdminPage';
import { SelectModePage } from './features/accessibility/SelectModePage';
import { AccessibilityPage } from './features/accessibility/AccessibilityPage';

const AppRouter: React.FC = () => {
  const { screen } = useAppContext();

  switch (screen) {
    case 'login':
      return <LoginPage />;
    case 'admin':
      return <AdminPage />;
    case 'select-mode':
      return <SelectModePage />;
    case 'accessibility':
      return <AccessibilityPage />;
    default:
      return <LoginPage />;
  }
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
};

export default App;
