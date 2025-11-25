import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { LoginForm, LoadingSpinner } from './components';
import { Ingenerias, Biomedicas, Sociales, NotFound } from './pages';

// Componente para rutas protegidas
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner fullScreen message="Cargando..." />;
  }

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return <>{children}</>;
}

// Componente para redirigir al área del usuario
function RedirectToUserArea() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner fullScreen message="Cargando..." />;
  }

  if (!user) {
    return <LoginForm />;
  }

  // Redirigir al área del usuario
  return <Navigate to={`/${user.area.toLowerCase()}`} replace />;
}

export function App() {
  return (
    <Routes>
      {/* Ruta raíz - redirige al área del usuario o muestra login */}
      <Route path="/" element={<RedirectToUserArea />} />

      {/* Rutas de áreas protegidas */}
      <Route
        path="/ingenerias"
        element={
          <ProtectedRoute>
            <Ingenerias />
          </ProtectedRoute>
        }
      />
      <Route
        path="/biomedicas"
        element={
          <ProtectedRoute>
            <Biomedicas />
          </ProtectedRoute>
        }
      />
      <Route
        path="/sociales"
        element={
          <ProtectedRoute>
            <Sociales />
          </ProtectedRoute>
        }
      />

      {/* Ruta 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
