import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
  ReactElement,
} from 'react';
import { AppScreen, AccessibilityMode, AuthState } from '../types';

interface AppContextValue {
  screen: AppScreen;
  navigateTo: (screen: AppScreen) => void;
  auth: AuthState;
  setAuth: (auth: AuthState) => void;
  selectedMode: AccessibilityMode | null;
  setSelectedMode: (mode: AccessibilityMode | null) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps): ReactElement {
  const [screen, setScreen] = useState<AppScreen>('login');
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    username: null,
  });
  const [selectedMode, setSelectedMode] = useState<AccessibilityMode | null>(null);

  const navigateTo = useCallback((newScreen: AppScreen) => {
    setScreen(newScreen);
  }, []);

  const logout = useCallback(() => {
    setAuth({ isAuthenticated: false, username: null });
    setScreen('login');
  }, []);

  const value: AppContextValue = {
    screen,
    navigateTo,
    auth,
    setAuth,
    selectedMode,
    setSelectedMode,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext debe usarse dentro de <AppProvider>');
  }
  return context;
}
