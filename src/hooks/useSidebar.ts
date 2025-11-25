import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS, BREAKPOINTS } from '../utils/constants';

interface UseSidebarResult {
  isOpen: boolean;
  isCollapsed: boolean;
  isMobile: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
  toggleCollapse: () => void;
}

export function useSidebar(): UseSidebarResult {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.sidebarCollapsed);
    return saved === 'true';
  });
  const [isMobile, setIsMobile] = useState(() => {
    return typeof window !== 'undefined' && window.innerWidth <= BREAKPOINTS.mobile;
  });

  // Detectar cambios de tamaño de ventana
  useEffect(() => {
    let timeoutId: number;

    function handleResize() {
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        const mobile = window.innerWidth <= BREAKPOINTS.mobile;
        setIsMobile(mobile);

        // Cerrar sidebar al cambiar a desktop
        if (!mobile && isOpen) {
          setIsOpen(false);
        }
      }, 250);
    }

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, [isOpen]);

  // Prevenir scroll del body cuando el sidebar está abierto en móvil
  useEffect(() => {
    if (isMobile && isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, [isMobile, isOpen]);

  const openSidebar = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeSidebar = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleSidebar = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const toggleCollapse = useCallback(() => {
    if (isMobile) return;

    setIsCollapsed(prev => {
      const newValue = !prev;
      localStorage.setItem(STORAGE_KEYS.sidebarCollapsed, String(newValue));
      return newValue;
    });
  }, [isMobile]);

  return {
    isOpen,
    isCollapsed,
    isMobile,
    openSidebar,
    closeSidebar,
    toggleSidebar,
    toggleCollapse,
  };
}
