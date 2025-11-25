// URL base de la API de Google Apps Script
export const API_BASE_URL = 'https://script.google.com/macros/s/AKfycbwyHmnI4nmmYxWvy4yjniQz7mKw2fwMppCOyZUTM7e30oZjXybkqDEKR_tEDQQ16Pl9dA/exec';

// Enlaces externos
export const EXTERNAL_LINKS = {
  temario: 'https://sites.google.com/view/cepreunapquiziz/temario-cepreuna',
  tutorial: 'https://sites.google.com/view/cepreunapquiziz/tutorial-de-aula-virtual',
  soporte: 'https://wa.link/coi3ki',
  packCepreuna: 'https://wa.link/lb7rpi',
  temarioGeneral: 'https://sites.google.com/view/cepreunapquiziz/temario-general',
};

// Configuración de almacenamiento local
export const STORAGE_KEYS = {
  authUser: 'sinapsis_auth_user',
  sidebarCollapsed: 'sinapsis_sidebar_collapsed',
  tableViewMode: 'sinapsis_table_view_mode',
  currentWeek: 'sinapsis_current_week',
};

// Breakpoints
export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1280,
};

// Tiempos de animación y delays
export const TIMING = {
  toastDuration: 3000,
  debounceResize: 250,
  cacheExpiry: 300000, // 5 minutos
};

// Nombres de áreas para mostrar
export const AREA_DISPLAY_NAMES: Record<string, string> = {
  Ingenerias: 'Ingenierías',
  Biomedicas: 'Biomédicas',
  Sociales: 'Sociales',
  TODAS: 'Todas las Áreas',
};

// Columnas que se ocultan en vista móvil compacta
export const HIDDEN_COLUMNS_MOBILE = ['PDF CEPRE', 'Solucionario'];

// Semana por defecto al cargar
export const DEFAULT_WEEK = 'SEMANA 1';
