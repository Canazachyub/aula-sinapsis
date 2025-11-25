// Tipos de Área
export type AreaType = 'Ingenerias' | 'Biomedicas' | 'Sociales';
export type AreaFilterType = AreaType | 'TODAS';

// Datos de usuario autenticado
export interface User {
  email: string;
  usuario: string;
  areas: AreaType[]; // Array de áreas a las que tiene acceso
  area: AreaType; // Primera área (para compatibilidad)
  ciclo: string;
}

// Respuesta de autenticación
export interface AuthResponse {
  success: boolean;
  authenticated: boolean;
  user?: User;
  error?: string;
  message?: string;
}

// Datos de una fila de la tabla
export interface WeekRowData {
  CICLO: string;
  Curso: string;
  Tema: string;
  Subtema: string;
  Area: string;
  'PDF CEPRE': string;
  Solucionario: string;
  Quizizz: string;
  [key: string]: string;
}

// Respuesta de datos de semana
export interface WeekDataResponse {
  success: boolean;
  weekName: string;
  area: string;
  headers: string[];
  data: WeekRowData[];
  total: number;
  error?: string;
}

// Respuesta de lista de semanas
export interface WeeksListResponse {
  success: boolean;
  weeks: string[];
  total: number;
  error?: string;
}

// Estado de la aplicación
export interface AppState {
  currentWeek: string;
  currentArea: AreaFilterType;
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  isMobile: boolean;
  isLoading: boolean;
  tableViewMode: 'compact' | 'full';
}

// Props de componentes
export interface HeaderProps {
  onMenuToggle: () => void;
  userName?: string;
  onLogout: () => void;
}

export interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  isMobile: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
  currentWeek: string;
  currentArea: AreaFilterType;
  weeks: string[];
  userAreas: AreaType[]; // Cambiado a array
  onWeekChange: (week: string) => void;
  onAreaChange: (area: AreaFilterType) => void;
}

export interface DataTableProps {
  data: WeekRowData[];
  headers: string[];
  isLoading: boolean;
  viewMode: 'compact' | 'full';
  isMobile: boolean;
  onImageClick: (url: string) => void;
}

export interface MobileNavProps {
  onMenuClick: () => void;
  onFilterClick: () => void;
  onHomeClick: () => void;
  onRefreshClick: () => void;
}

export interface ImageModalProps {
  isOpen: boolean;
  imageUrl: string;
  onClose: () => void;
}

export interface ToastProps {
  message: string;
  type: 'info' | 'success' | 'error';
  isVisible: boolean;
}

// Constantes de colores por área
export const AREA_COLORS: Record<AreaType, { bg: string; text: string; light: string }> = {
  Ingenerias: {
    bg: '#fd7e14',
    text: '#ffffff',
    light: 'rgba(253, 126, 20, 0.05)',
  },
  Biomedicas: {
    bg: '#20c997',
    text: '#ffffff',
    light: 'rgba(32, 201, 151, 0.05)',
  },
  Sociales: {
    bg: '#6f42c1',
    text: '#ffffff',
    light: 'rgba(111, 66, 193, 0.05)',
  },
};

// Iconos por área
export const AREA_ICONS: Record<AreaType, string> = {
  Ingenerias: 'bi-gear',
  Biomedicas: 'bi-heart-pulse',
  Sociales: 'bi-people',
};

// Lista de todas las áreas
export const ALL_AREAS: AreaType[] = ['Ingenerias', 'Biomedicas', 'Sociales'];
