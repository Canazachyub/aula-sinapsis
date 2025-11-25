import { useState, useCallback, useRef } from 'react';
import { TIMING } from '../utils/constants';

type ToastType = 'info' | 'success' | 'error';

interface ToastState {
  message: string;
  type: ToastType;
  isVisible: boolean;
}

interface UseToastResult {
  toast: ToastState;
  showToast: (message: string, type?: ToastType) => void;
  hideToast: () => void;
}

export function useToast(): UseToastResult {
  const [toast, setToast] = useState<ToastState>({
    message: '',
    type: 'info',
    isVisible: false,
  });

  const timeoutRef = useRef<number | null>(null);

  const hideToast = useCallback(() => {
    setToast(prev => ({ ...prev, isVisible: false }));
  }, []);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    // Limpiar timeout anterior
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setToast({
      message,
      type,
      isVisible: true,
    });

    // Auto-ocultar después del tiempo configurado
    timeoutRef.current = window.setTimeout(() => {
      hideToast();
    }, TIMING.toastDuration);
  }, [hideToast]);

  return {
    toast,
    showToast,
    hideToast,
  };
}
