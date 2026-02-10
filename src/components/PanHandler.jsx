import { useRef, useEffect } from 'react';
import { useZoom } from '../context/ZoomContext';

const PanHandler = ({ children }) => {
  const { zoomLevel, panPosition, setPan } = useZoom();
  const containerRef = useRef(null);
  const isDraggingRef = useRef(false);
  const startPosRef = useRef({ x: 0, y: 0 });
  const currentPanRef = useRef(panPosition);

  // Atualiza a referência do pan quando mudar
  useEffect(() => {
    currentPanRef.current = panPosition;
  }, [panPosition]);

  // Só habilita pan se zoom > 100%
  const canPan = zoomLevel > 100;

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    const handleMouseDown = (e) => {
      if (!canPan) return;

      // Não inicia pan se clicar em botões, links, etc
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('button') || e.target.closest('a')) {
        return;
      }

      isDraggingRef.current = true;
      startPosRef.current = {
        x: e.clientX - currentPanRef.current.x,
        y: e.clientY - currentPanRef.current.y,
      };
      container.style.cursor = 'grabbing';
      container.style.userSelect = 'none';
      e.preventDefault();
    };

    const handleMouseMove = (e) => {
      if (!isDraggingRef.current || !canPan) return;

      const newX = e.clientX - startPosRef.current.x;
      const newY = e.clientY - startPosRef.current.y;

      // Limita o pan (permite movimento livre, mas pode ser ajustado depois)
      setPan(newX, newY);
    };

    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        if (container) {
          container.style.cursor = canPan ? 'grab' : 'default';
          container.style.userSelect = '';
        }
      }
    };

    if (canPan) {
      container.style.cursor = 'grab';
      container.addEventListener('mousedown', handleMouseDown);
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    } else {
      container.style.cursor = 'default';
    }

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [canPan, zoomLevel, setPan]);

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
      {children}
    </div>
  );
};

export default PanHandler;
