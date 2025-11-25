import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function NotFound() {
  const { user } = useAuth();

  const redirectPath = user
    ? `/${user.area.toLowerCase()}`
    : '/';

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-icon">
          <i className="bi bi-exclamation-triangle"></i>
        </div>
        <h1 className="not-found-title">404</h1>
        <p className="not-found-message">
          La página que buscas no existe o no tienes acceso a ella.
        </p>
        <Link to={redirectPath} className="not-found-button">
          <i className="bi bi-house"></i>
          {user ? 'Volver a mi área' : 'Ir al inicio'}
        </Link>
      </div>
    </div>
  );
}
