import type {
  AuthResponse,
  WeeksListResponse,
  WeekDataResponse,
  AreaFilterType,
} from '../types';
import { API_BASE_URL } from '../utils/constants';

// Cache para datos
const dataCache = new Map<string, { data: WeekDataResponse; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutos

// Detectar si estamos en desarrollo o producción
const isDev = import.meta.env.DEV;

// En desarrollo usar proxy, en producción usar URL directa
const getApiUrl = (): string => {
  if (isDev) {
    return '/api'; // Proxy configurado en vite.config.ts
  }
  return API_BASE_URL;
};

/**
 * Realiza una petición a la API de Google Apps Script
 */
async function fetchApi<T>(params: Record<string, string>): Promise<T> {
  const baseUrl = getApiUrl();

  // Construir URL correctamente
  let url: URL;
  if (isDev) {
    url = new URL(baseUrl, window.location.origin);
  } else {
    url = new URL(baseUrl);
  }

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  try {
    const response = await fetch(url.toString(), {
      method: 'GET',
      redirect: 'follow',
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const text = await response.text();

    try {
      const data = JSON.parse(text);
      return data as T;
    } catch {
      console.error('Error parsing JSON:', text.substring(0, 200));
      throw new Error('Respuesta no válida del servidor');
    }
  } catch (error) {
    console.error('Error en la petición API:', error);
    throw error;
  }
}

/**
 * Valida un usuario por correo electrónico
 */
export async function loginUser(email: string): Promise<AuthResponse> {
  try {
    const response = await fetchApi<AuthResponse>({
      action: 'login',
      email: email.trim().toLowerCase(),
    });
    return response;
  } catch (error) {
    return {
      success: false,
      authenticated: false,
      error: 'Error de conexión. Por favor, intenta de nuevo.',
    };
  }
}

/**
 * Obtiene la lista de semanas disponibles
 */
export async function fetchWeeks(): Promise<WeeksListResponse> {
  try {
    const response = await fetchApi<WeeksListResponse>({
      action: 'weeks',
    });
    return response;
  } catch (error) {
    return {
      success: false,
      weeks: [],
      total: 0,
      error: 'Error al cargar las semanas',
    };
  }
}

/**
 * Obtiene los datos de una semana específica
 */
export async function fetchWeekData(
  week: string,
  area: AreaFilterType = 'TODAS'
): Promise<WeekDataResponse> {
  const cacheKey = `${week}_${area}`;

  // Verificar cache
  const cached = dataCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  try {
    const response = await fetchApi<WeekDataResponse>({
      action: 'data',
      week: week,
      area: area,
    });

    // Guardar en cache
    if (response.success) {
      dataCache.set(cacheKey, {
        data: response,
        timestamp: Date.now(),
      });

      // Limpiar cache si es muy grande
      if (dataCache.size > 20) {
        const firstKey = dataCache.keys().next().value;
        if (firstKey) {
          dataCache.delete(firstKey);
        }
      }
    }

    return response;
  } catch (error) {
    return {
      success: false,
      weekName: week,
      area: area,
      headers: [],
      data: [],
      total: 0,
      error: 'Error al cargar los datos de la semana',
    };
  }
}

/**
 * Limpia el cache de datos
 */
export function clearCache(): void {
  dataCache.clear();
}

/**
 * Obtiene un item del cache
 */
export function getCachedData(week: string, area: AreaFilterType): WeekDataResponse | null {
  const cacheKey = `${week}_${area}`;
  const cached = dataCache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  return null;
}
