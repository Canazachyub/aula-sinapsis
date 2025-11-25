import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User, AreaType } from '../types';
import { loginUser } from '../services/api';
import { STORAGE_KEYS } from '../utils/constants';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar usuario del localStorage al iniciar
  useEffect(() => {
    const savedUser = localStorage.getItem(STORAGE_KEYS.authUser);
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser) as User;
        // Asegurar compatibilidad con formato antiguo (sin array de áreas)
        if (!parsedUser.areas && parsedUser.area) {
          parsedUser.areas = [parsedUser.area];
        }
        setUser(parsedUser);
      } catch {
        localStorage.removeItem(STORAGE_KEYS.authUser);
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await loginUser(email);

      if (response.success && response.authenticated && response.user) {
        // Obtener áreas del response (puede ser array o string único)
        const responseUser = response.user as {
          email: string;
          usuario: string;
          area: string;
          areas?: string[];
          ciclo: string;
        };

        // Construir array de áreas
        let userAreas: AreaType[] = [];
        if (responseUser.areas && Array.isArray(responseUser.areas)) {
          userAreas = responseUser.areas as AreaType[];
        } else if (responseUser.area) {
          userAreas = [responseUser.area as AreaType];
        }

        const userData: User = {
          email: responseUser.email,
          usuario: responseUser.usuario,
          areas: userAreas,
          area: userAreas[0] || ('Ingenerias' as AreaType),
          ciclo: responseUser.ciclo,
        };

        setUser(userData);
        localStorage.setItem(STORAGE_KEYS.authUser, JSON.stringify(userData));
        setIsLoading(false);
        return true;
      } else {
        setError(response.error || response.message || 'Usuario no encontrado');
        setIsLoading(false);
        return false;
      }
    } catch (err) {
      setError('Error de conexión. Por favor, intenta de nuevo.');
      setIsLoading(false);
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setError(null);
    localStorage.removeItem(STORAGE_KEYS.authUser);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}
