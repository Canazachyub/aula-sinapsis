interface MobileNavProps {
  onMenuClick: () => void;
  onFilterClick: () => void;
  onHomeClick: () => void;
  onRefreshClick: () => void;
}

export function MobileNav({
  onMenuClick,
  onFilterClick,
  onHomeClick,
  onRefreshClick,
}: MobileNavProps) {
  return (
    <nav className="mobile-bottom-nav">
      <div className="mobile-nav-container">
        <button
          className="mobile-nav-btn"
          onClick={onMenuClick}
          type="button"
          aria-label="Menú"
        >
          <i className="bi bi-list"></i>
          <span>Menú</span>
        </button>

        <button
          className="mobile-nav-btn"
          onClick={onFilterClick}
          type="button"
          aria-label="Filtros"
        >
          <i className="bi bi-funnel"></i>
          <span>Filtros</span>
        </button>

        <button
          className="mobile-nav-btn"
          onClick={onHomeClick}
          type="button"
          aria-label="Inicio"
        >
          <i className="bi bi-house"></i>
          <span>Inicio</span>
        </button>

        <button
          className="mobile-nav-btn"
          onClick={onRefreshClick}
          type="button"
          aria-label="Actualizar"
        >
          <i className="bi bi-arrow-clockwise"></i>
          <span>Actualizar</span>
        </button>
      </div>
    </nav>
  );
}
