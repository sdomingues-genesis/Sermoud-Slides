import { useState, useEffect } from 'react';

/**
 * Hook para calcular escala proporcional no mobile
 * Mantém o layout desktop (landscape) e aplica escala para caber no mobile
 * 
 * @param {Object} options - Opções de configuração
 * @param {number} options.desktopWidth - Largura padrão do desktop (padrão: 1920)
 * @param {number} options.desktopHeight - Altura padrão do desktop (padrão: 1080)
 * @param {number} options.aspectRatio - Proporção desejada (padrão: 16/9)
 * @returns {Object} - { isMobile, scale, letterboxTop, letterboxBottom, containerStyle }
 */
export const useMobileScale = ({
  desktopWidth = 1920,
  desktopHeight = 1080,
  aspectRatio = 16 / 9,
} = {}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [scale, setScale] = useState(1);
  const [letterboxTop, setLetterboxTop] = useState(0);
  const [letterboxBottom, setLetterboxBottom] = useState(0);

  useEffect(() => {
    const calculateScale = () => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      // Detecta se é mobile (largura menor que 768px ou altura maior que largura)
      const isMobileDevice = windowWidth < 768 || windowHeight > windowWidth;
      
      setIsMobile(isMobileDevice);

      if (!isMobileDevice) {
        // Desktop: sem escala
        setScale(1);
        setLetterboxTop(0);
        setLetterboxBottom(0);
        return;
      }

      // Mobile: calcular escala proporcional
      // Usa a proporção desktop (16:9) como base
      const targetAspectRatio = aspectRatio;
      const windowAspectRatio = windowWidth / windowHeight;

      let calculatedScale;
      let calculatedTop = 0;
      let calculatedBottom = 0;

      // Calcula a escala baseada na largura e altura disponíveis
      const scaleByWidth = windowWidth / desktopWidth;
      const scaleByHeight = windowHeight / desktopHeight;

      // Usa a menor escala para garantir que tudo caiba na tela
      calculatedScale = Math.min(scaleByWidth, scaleByHeight);

      // Calcula as dimensões escaladas
      const scaledWidth = desktopWidth * calculatedScale;
      const scaledHeight = desktopHeight * calculatedScale;

      // Calcula o espaço extra (letterbox)
      const extraWidth = windowWidth - scaledWidth;
      const extraHeight = windowHeight - scaledHeight;

      // Adiciona letterbox (barras pretas) em cima e embaixo quando necessário
      if (extraHeight > 0) {
        calculatedTop = extraHeight / 2;
        calculatedBottom = extraHeight / 2;
      }

      // Garantir que a escala não seja maior que 1 (não aumentar no mobile)
      calculatedScale = Math.min(calculatedScale, 1);

      setScale(calculatedScale);
      setLetterboxTop(calculatedTop);
      setLetterboxBottom(calculatedBottom);
    };

    // Calcular na montagem
    calculateScale();

    // Recalcular no resize
    window.addEventListener('resize', calculateScale);
    window.addEventListener('orientationchange', calculateScale);

    return () => {
      window.removeEventListener('resize', calculateScale);
      window.removeEventListener('orientationchange', calculateScale);
    };
  }, [desktopWidth, desktopHeight, aspectRatio]);

  const containerStyle = {
    width: `${desktopWidth}px`,
    height: `${desktopHeight}px`,
    transform: `scale(${scale})`,
    transformOrigin: 'center center',
    margin: '0 auto',
    position: 'relative',
  };

  return {
    isMobile,
    scale,
    letterboxTop,
    letterboxBottom,
    containerStyle,
  };
};
