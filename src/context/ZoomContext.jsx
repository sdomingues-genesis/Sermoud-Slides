import { createContext, useContext, useState, useEffect } from 'react';

const ZoomContext = createContext();

export const ZoomProvider = ({ children }) => {
  const [zoomLevel, setZoomLevel] = useState(100); // Zoom em porcentagem (100% = normal)
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 }); // Posição do pan
  const minZoom = 50; // 50%
  const maxZoom = 150; // 150%

  const zoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 10, maxZoom));
  };

  const zoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 10, minZoom));
  };

  const resetZoom = () => {
    setZoomLevel(100);
    setPanPosition({ x: 0, y: 0 }); // Reseta também o pan
  };

  const setZoom = (level) => {
    const clampedLevel = Math.max(minZoom, Math.min(level, maxZoom));
    setZoomLevel(clampedLevel);
    // Se voltar para 100%, reseta o pan
    if (clampedLevel === 100) {
      setPanPosition({ x: 0, y: 0 });
    }
  };

  const setPan = (x, y) => {
    setPanPosition({ x, y });
  };

  const resetPan = () => {
    setPanPosition({ x: 0, y: 0 });
  };

  // Suporte para Ctrl + scroll do mouse
  useEffect(() => {
    const handleWheel = (e) => {
      // Verifica se Ctrl está pressionado
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        
        // Calcula o novo nível de zoom baseado no scroll
        const delta = e.deltaY > 0 ? -5 : 5;
        setZoomLevel((prev) => {
          const newLevel = prev + delta;
          return Math.max(minZoom, Math.min(newLevel, maxZoom));
        });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return (
    <ZoomContext.Provider value={{ 
      zoomLevel, 
      zoomIn, 
      zoomOut, 
      resetZoom, 
      setZoom,
      panPosition,
      setPan,
      resetPan,
    }}>
      {children}
    </ZoomContext.Provider>
  );
};

export const useZoom = () => {
  const context = useContext(ZoomContext);
  if (!context) {
    throw new Error('useZoom must be used within a ZoomProvider');
  }
  return context;
};
