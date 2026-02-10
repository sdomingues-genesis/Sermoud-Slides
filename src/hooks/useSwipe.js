import { useRef, useEffect } from 'react';

/**
 * Hook para detectar gestos de swipe (deslizar)
 * 
 * @param {Object} callbacks - Funções de callback
 * @param {Function} callbacks.onSwipeLeft - Chamado quando desliza para a esquerda
 * @param {Function} callbacks.onSwipeRight - Chamado quando desliza para a direita
 * @param {number} minSwipeDistance - Distância mínima em pixels para considerar um swipe (padrão: 50)
 * @returns {Object} - { touchStart, touchEnd } - Handlers para eventos touch
 */
export const useSwipe = ({
  onSwipeLeft,
  onSwipeRight,
  minSwipeDistance = 50,
} = {}) => {
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const touchEndX = useRef(null);
  const touchEndY = useRef(null);

  const minSwipeDistanceRef = useRef(minSwipeDistance);

  useEffect(() => {
    minSwipeDistanceRef.current = minSwipeDistance;
  }, [minSwipeDistance]);

  const onTouchStart = (e) => {
    touchEndX.current = null;
    touchEndY.current = null;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    if (!touchStartY.current || !touchEndY.current) return;

    const distanceX = touchStartX.current - touchEndX.current;
    const distanceY = touchStartY.current - touchEndY.current;
    const absDistanceX = Math.abs(distanceX);
    const absDistanceY = Math.abs(distanceY);

    // Verifica se o movimento horizontal é maior que o vertical (swipe horizontal)
    // E se a distância é maior que o mínimo necessário
    if (absDistanceX > absDistanceY && absDistanceX > minSwipeDistanceRef.current) {
      if (distanceX > 0) {
        // Swipe para a esquerda (dedo moveu da direita para esquerda)
        onSwipeLeft?.();
      } else {
        // Swipe para a direita (dedo moveu da esquerda para direita)
        onSwipeRight?.();
      }
    }

    // Reset
    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  return {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  };
};
