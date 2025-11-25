import { useState, useEffect, useCallback } from 'react';
import type { WeekRowData, AreaFilterType } from '../types';
import { fetchWeeks, fetchWeekData, clearCache } from '../services/api';
import { DEFAULT_WEEK, STORAGE_KEYS } from '../utils/constants';

interface UseWeekDataResult {
  weeks: string[];
  currentWeek: string;
  data: WeekRowData[];
  headers: string[];
  isLoading: boolean;
  error: string | null;
  setCurrentWeek: (week: string) => void;
  refreshData: () => Promise<void>;
}

export function useWeekData(area: AreaFilterType): UseWeekDataResult {
  const [weeks, setWeeks] = useState<string[]>([]);
  const [currentWeek, setCurrentWeekState] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.currentWeek) || DEFAULT_WEEK;
  });
  const [data, setData] = useState<WeekRowData[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar lista de semanas
  useEffect(() => {
    async function loadWeeks() {
      const response = await fetchWeeks();
      if (response.success) {
        setWeeks(response.weeks);
        // Si la semana guardada no existe, usar la primera
        if (!response.weeks.includes(currentWeek) && response.weeks.length > 0) {
          setCurrentWeekState(response.weeks[0]);
        }
      } else {
        setError(response.error || 'Error al cargar semanas');
      }
    }
    loadWeeks();
  }, [currentWeek]);

  // Cargar datos de la semana actual
  useEffect(() => {
    async function loadData() {
      if (!currentWeek) return;

      setIsLoading(true);
      setError(null);

      const response = await fetchWeekData(currentWeek, area);

      if (response.success) {
        setData(response.data);
        setHeaders(response.headers);
      } else {
        setError(response.error || 'Error al cargar datos');
        setData([]);
        setHeaders([]);
      }

      setIsLoading(false);
    }

    loadData();
  }, [currentWeek, area]);

  const setCurrentWeek = useCallback((week: string) => {
    setCurrentWeekState(week);
    localStorage.setItem(STORAGE_KEYS.currentWeek, week);
  }, []);

  const refreshData = useCallback(async () => {
    clearCache();
    setIsLoading(true);
    setError(null);

    const response = await fetchWeekData(currentWeek, area);

    if (response.success) {
      setData(response.data);
      setHeaders(response.headers);
    } else {
      setError(response.error || 'Error al actualizar datos');
    }

    setIsLoading(false);
  }, [currentWeek, area]);

  return {
    weeks,
    currentWeek,
    data,
    headers,
    isLoading,
    error,
    setCurrentWeek,
    refreshData,
  };
}
