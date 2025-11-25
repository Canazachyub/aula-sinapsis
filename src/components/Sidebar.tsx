import React from 'react';
import type { AreaType, AreaFilterType } from '../types';
import { EXTERNAL_LINKS, AREA_DISPLAY_NAMES } from '../utils/constants';
import { AREA_ICONS, ALL_AREAS } from '../types';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  isMobile: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
  currentWeek: string;
  currentArea: AreaFilterType;
  weeks: string[];
  userAreas: AreaType[]; // Array de áreas del usuario
  userName?: string;
  onWeekChange: (week: string) => void;
  onAreaChange: (area: AreaFilterType) => void;
  onLogout: () => void;
}

export function Sidebar({
  isOpen,
  isCollapsed,
  isMobile,
  onClose,
  onToggleCollapse,
  currentWeek,
  currentArea,
  weeks,
  userAreas,
  userName,
  onWeekChange,
  onAreaChange,
  onLogout,
}: SidebarProps) {
  const sidebarClass = `sidebar ${isOpen ? 'active' : ''} ${isCollapsed && !isMobile ? 'collapsed' : ''}`;

  // Verificar si el usuario tiene acceso a un área
  const hasAccessToArea = (area: AreaType): boolean => {
    return userAreas.includes(area);
  };

  // Verificar si el usuario tiene acceso a todas las áreas
  const hasAccessToAllAreas = userAreas.length === 3;

  const handleAreaClick = (area: AreaFilterType) => {
    // Permitir TODAS solo si tiene acceso a más de un área
    if (area === 'TODAS') {
      if (userAreas.length > 1) {
        onAreaChange(area);
        if (isMobile) onClose();
      }
    } else if (hasAccessToArea(area as AreaType)) {
      onAreaChange(area);
      if (isMobile) onClose();
    }
  };

  const handleWeekChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onWeekChange(e.target.value);
    if (isMobile) onClose();
  };

  return (
    <>
      {/* Overlay para móvil */}
      <div
        className={`sidebar-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />

      <aside className={sidebarClass}>
        {/* Botón de colapsar (solo desktop) */}
        {!isMobile && (
          <button
            className="sidebar-toggle"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'Expandir menú' : 'Colapsar menú'}
            type="button"
          >
            <i className={`bi bi-chevron-${isCollapsed ? 'right' : 'left'}`}></i>
          </button>
        )}

        <div className="sidebar-header">
          {isMobile && (
            <button className="sidebar-close" onClick={onClose} type="button">
              <i className="bi bi-x-lg"></i>
            </button>
          )}
          <h2 className="sidebar-title">Panel de Control</h2>
          {isMobile && userName && (
            <div className="sidebar-user">
              <i className="bi bi-person-circle"></i>
              <span>{userName}</span>
            </div>
          )}
        </div>

        {/* Selector de Semana */}
        <div className="week-selector-container">
          <div className="week-selector-label">
            <i className="bi bi-calendar-week"></i>
            <span>Seleccionar Semana</span>
          </div>
          <select
            className="week-select"
            value={currentWeek}
            onChange={handleWeekChange}
          >
            {weeks.map((week) => (
              <option key={week} value={week}>
                {week}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro de Área */}
        <div className="area-filter-container">
          <div className="filter-title">Filtrar por Área</div>
          <div className="area-buttons">
            {/* Botón Todas las Áreas - solo si tiene acceso a más de 1 área */}
            {userAreas.length > 1 && (
              <button
                className={`btn-area btn-todas ${currentArea === 'TODAS' ? 'active' : ''}`}
                onClick={() => handleAreaClick('TODAS')}
                type="button"
              >
                <i className="bi bi-grid-3x3-gap"></i>
                <span>Todas las Áreas</span>
                {hasAccessToAllAreas && (
                  <span className="access-badge">3 áreas</span>
                )}
              </button>
            )}

            {/* Botones de áreas */}
            {ALL_AREAS.map((area) => {
              const hasAccess = hasAccessToArea(area);
              const isActive = currentArea === area;

              return (
                <button
                  key={area}
                  className={`btn-area btn-${area.toLowerCase()} ${isActive ? 'active' : ''} ${!hasAccess ? 'disabled' : ''}`}
                  onClick={() => handleAreaClick(area)}
                  disabled={!hasAccess}
                  type="button"
                  title={hasAccess ? `Filtrar por ${AREA_DISPLAY_NAMES[area]}` : `No tienes acceso a ${AREA_DISPLAY_NAMES[area]}`}
                >
                  <i className={`bi ${AREA_ICONS[area]}`}></i>
                  <span>{AREA_DISPLAY_NAMES[area]}</span>
                  {!hasAccess && <i className="bi bi-lock-fill lock-icon"></i>}
                  {hasAccess && userAreas.length > 1 && (
                    <i className="bi bi-check-circle-fill access-icon"></i>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Enlaces Rápidos */}
        <div className="quick-links">
          <div className="quick-links-title">Enlaces Rápidos</div>
          <a
            href={EXTERNAL_LINKS.packCepreuna}
            target="_blank"
            rel="noopener noreferrer"
            className="quick-link"
          >
            <i className="bi bi-box-seam"></i>
            <span>Pack CEPREUNA</span>
          </a>
          <a
            href={EXTERNAL_LINKS.temarioGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="quick-link"
          >
            <i className="bi bi-journal-text"></i>
            <span>Temario General</span>
          </a>
          <a
            href={EXTERNAL_LINKS.temario}
            target="_blank"
            rel="noopener noreferrer"
            className="quick-link"
          >
            <i className="bi bi-calendar-check"></i>
            <span>Temario Semanal</span>
          </a>
          <a
            href={EXTERNAL_LINKS.tutorial}
            target="_blank"
            rel="noopener noreferrer"
            className="quick-link"
          >
            <i className="bi bi-book"></i>
            <span>Tutorial</span>
          </a>
        </div>

        {/* Acciones del usuario - visible en móvil */}
        {isMobile && (
          <div className="sidebar-actions">
            <a
              href={EXTERNAL_LINKS.soporte}
              target="_blank"
              rel="noopener noreferrer"
              className="sidebar-action-btn btn-soporte"
            >
              <i className="bi bi-whatsapp"></i>
              <span>Soporte WhatsApp</span>
            </a>
            <button
              className="sidebar-action-btn btn-logout"
              onClick={() => {
                onClose();
                onLogout();
              }}
              type="button"
            >
              <i className="bi bi-box-arrow-right"></i>
              <span>Cerrar Sesión</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
