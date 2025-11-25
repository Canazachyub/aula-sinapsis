import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { EXTERNAL_LINKS } from '../utils/constants';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const { login, isLoading, error, clearError } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      return;
    }

    await login(email);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) {
      clearError();
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <i className="bi bi-mortarboard"></i>
          </div>
          <h1 className="login-title">Aula Virtual SINAPSIS</h1>
          <p className="login-subtitle">Sistema de Gestión de Cursos CEPREUNA</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              <i className="bi bi-envelope"></i>
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              className={`form-input ${error ? 'error' : ''}`}
              placeholder="Ingresa tu correo registrado"
              value={email}
              onChange={handleEmailChange}
              disabled={isLoading}
              autoComplete="email"
              autoFocus
            />
          </div>

          {error && (
            <div className="error-message">
              <i className="bi bi-exclamation-circle"></i>
              {error}
            </div>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={isLoading || !email.trim()}
          >
            {isLoading ? (
              <>
                <span className="spinner-small"></span>
                Verificando...
              </>
            ) : (
              <>
                <i className="bi bi-box-arrow-in-right"></i>
                Ingresar
              </>
            )}
          </button>
        </form>

        <div className="login-footer">
          <p className="help-text">
            <i className="bi bi-info-circle"></i>
            Usa el correo con el que te registraste para acceder a tu área
          </p>
          <a
            href={EXTERNAL_LINKS.packCepreuna}
            target="_blank"
            rel="noopener noreferrer"
            className="support-link"
          >
            <i className="bi bi-whatsapp"></i>
            ¡Inscríbete aquí!
          </a>
        </div>
      </div>
    </div>
  );
}
