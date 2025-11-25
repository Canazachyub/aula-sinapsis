import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AreaType, AreaFilterType } from '../types';
import { useAuth } from '../context/AuthContext';
import { useWeekData } from '../hooks/useWeekData';
import { useSidebar } from '../hooks/useSidebar';
import { useToast } from '../hooks/useToast';
import {
  Header,
  Sidebar,
  DataTable,
  MobileNav,
  ImageModal,
  Toast,
  TableViewToggle,
} from '../components';
import { STORAGE_KEYS, AREA_DISPLAY_NAMES } from '../utils/constants';

interface AreaPageProps {
  area: AreaType;
}

export function AreaPage({ area }: AreaPageProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Verificar que el usuario tenga acceso a esta área
  useEffect(() => {
    if (user) {
      const hasAccess = user.areas.includes(area);
      if (!hasAccess) {
        // Redirigir a la primera área del usuario
        navigate(`/${user.areas[0].toLowerCase()}`, { replace: true });
      }
    }
  }, [user, area, navigate]);

  // Estado del filtro de área
  // Si tiene acceso a múltiples áreas, mostrar TODAS por defecto
  // Si solo tiene una área, mostrar esa área
  const [currentArea, setCurrentArea] = useState<AreaFilterType>(() => {
    if (user && user.areas.length > 1) {
      return 'TODAS';
    }
    return area;
  });

  // Hooks personalizados
  const {
    weeks,
    currentWeek,
    data,
    headers,
    isLoading,
    setCurrentWeek,
    refreshData,
  } = useWeekData(currentArea);

  const {
    isOpen: sidebarOpen,
    isCollapsed: sidebarCollapsed,
    isMobile,
    openSidebar,
    closeSidebar,
    toggleSidebar,
    toggleCollapse,
  } = useSidebar();

  const { toast, showToast } = useToast();

  // Estado de vista de tabla
  const [tableViewMode, setTableViewMode] = useState<'compact' | 'full'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.tableViewMode);
    return saved === 'full' ? 'full' : 'compact';
  });

  // Estado del modal de imagen
  const [imageModal, setImageModal] = useState({
    isOpen: false,
    imageUrl: '',
  });

  // Manejadores de eventos
  const handleWeekChange = useCallback((week: string) => {
    setCurrentWeek(week);
    showToast(`Semana cambiada: ${week}`, 'info');
  }, [setCurrentWeek, showToast]);

  const handleAreaChange = useCallback((newArea: AreaFilterType) => {
    setCurrentArea(newArea);
    const displayName = AREA_DISPLAY_NAMES[newArea] || newArea;
    showToast(`Filtrado por: ${displayName}`, 'info');
  }, [showToast]);

  const handleLogout = useCallback(() => {
    logout();
    navigate('/', { replace: true });
  }, [logout, navigate]);

  const handleImageClick = useCallback((url: string) => {
    setImageModal({ isOpen: true, imageUrl: url });
  }, []);

  const handleCloseImageModal = useCallback(() => {
    setImageModal({ isOpen: false, imageUrl: '' });
  }, []);

  const handleToggleTableView = useCallback(() => {
    setTableViewMode((prev) => {
      const newMode = prev === 'compact' ? 'full' : 'compact';
      localStorage.setItem(STORAGE_KEYS.tableViewMode, newMode);
      showToast(
        newMode === 'full'
          ? 'Vista completa - Desliza para ver más columnas'
          : 'Vista compacta activada',
        'info'
      );
      return newMode;
    });
  }, [showToast]);

  const handleFilterClick = useCallback(() => {
    openSidebar();
    setTimeout(() => {
      const filterContainer = document.querySelector('.area-filter-container');
      filterContainer?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  }, [openSidebar]);

  const handleHomeClick = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRefreshClick = useCallback(async () => {
    showToast('Actualizando datos...', 'info');
    await refreshData();
    showToast('Datos actualizados', 'success');
  }, [refreshData, showToast]);

  if (!user) {
    return null;
  }

  // Construir texto de áreas para mostrar
  const areasText = user.areas.length === 3
    ? 'Todas las Áreas'
    : user.areas.map(a => AREA_DISPLAY_NAMES[a]).join(', ');

  return (
    <div className="app-container">
      <Header
        onMenuToggle={toggleSidebar}
        userName={user.usuario || user.email}
        onLogout={handleLogout}
      />

      <div className="main-container">
        <Sidebar
          isOpen={sidebarOpen}
          isCollapsed={sidebarCollapsed}
          isMobile={isMobile}
          onClose={closeSidebar}
          onToggleCollapse={toggleCollapse}
          currentWeek={currentWeek}
          currentArea={currentArea}
          weeks={weeks}
          userAreas={user.areas}
          userName={user.usuario || user.email}
          onWeekChange={handleWeekChange}
          onAreaChange={handleAreaChange}
          onLogout={handleLogout}
        />

        <main className="main-content">
          <div className="content-header">
            <div className="content-title-wrapper">
              <div className="content-info">
                <i className="bi bi-table content-icon"></i>
                <div className="content-text">
                  <h1 className="content-title">Gestión de Cursos</h1>
                  <div className="content-subtitle">
                    Acceso: {areasText} | Ciclo: {user.ciclo || 'N/A'}
                  </div>
                </div>
              </div>
              <div className="current-week-badge">
                <i className="bi bi-clock"></i>
                <span>{currentWeek}</span>
              </div>
            </div>
          </div>

          <div className={`table-container ${tableViewMode === 'full' ? 'full-view' : ''}`}>
            <div className="data-card">
              {isMobile && (
                <TableViewToggle
                  viewMode={tableViewMode}
                  onToggle={handleToggleTableView}
                />
              )}

              <DataTable
                data={data}
                headers={headers}
                isLoading={isLoading}
                viewMode={tableViewMode}
                isMobile={isMobile}
                onImageClick={handleImageClick}
              />
            </div>
          </div>
        </main>
      </div>

      {isMobile && (
        <MobileNav
          onMenuClick={toggleSidebar}
          onFilterClick={handleFilterClick}
          onHomeClick={handleHomeClick}
          onRefreshClick={handleRefreshClick}
        />
      )}

      <ImageModal
        isOpen={imageModal.isOpen}
        imageUrl={imageModal.imageUrl}
        onClose={handleCloseImageModal}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
      />
    </div>
  );
}
