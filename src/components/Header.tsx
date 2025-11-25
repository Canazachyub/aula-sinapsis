import { EXTERNAL_LINKS } from '../utils/constants';

interface HeaderProps {
  onMenuToggle: () => void;
  userName?: string;
  onLogout: () => void;
}

export function Header({ onMenuToggle, userName, onLogout }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-left">
        <button
          className="menu-toggle"
          onClick={onMenuToggle}
          aria-label="Menú"
          type="button"
        >
          <i className="bi bi-list"></i>
        </button>
        <div className="logo">
          <i className="bi bi-mortarboard"></i>
          <span>AULA VIRTUAL SINAPSIS</span>
        </div>
      </div>

      <div className="header-right">
        {userName && (
          <span className="user-badge">
            <i className="bi bi-person-circle"></i>
            <span className="user-name">{userName}</span>
          </span>
        )}

        <a
          href={EXTERNAL_LINKS.temario}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-header"
        >
          <i className="bi bi-calendar-check"></i>
          <span>Temario</span>
        </a>

        <a
          href={EXTERNAL_LINKS.tutorial}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-header"
        >
          <i className="bi bi-book"></i>
          <span>Tutorial</span>
        </a>

        <a
          href={EXTERNAL_LINKS.soporte}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-header"
        >
          <i className="bi bi-whatsapp"></i>
          <span>Soporte</span>
        </a>

        <button
          className="btn-header btn-logout"
          onClick={onLogout}
          type="button"
          title="Cerrar sesión"
        >
          <i className="bi bi-box-arrow-right"></i>
          <span>Salir</span>
        </button>
      </div>
    </header>
  );
}
