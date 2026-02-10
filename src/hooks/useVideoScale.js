import { useState, useEffect } from 'react';

/**
 * Hook para manter proporção fixa como um vídeo (16:9)
 * Sempre mantém a proporção 1920x1080 e escala proporcionalmente
 * 
 * @param {Object} options - Opções de configuração
 * @param {number} options.width - Largura padrão (padrão: 1920)
 * @param {number} options.height - Altura padrão (padrão: 1080)
 * @returns {Object} - { scale, containerStyle, wrapperStyle }
 */
export const useVideoScale = ({
  width = 1920,
  height = 1080,
} = {}) => {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const calculateScale = () => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      // Detecta se é mobile (largura menor que 768px ou altura maior que largura)
      const isMobileDevice = windowWidth < 768 || windowHeight > windowWidth;
      setIsMobile(isMobileDevice);

      if (!isMobileDevice) {
        // Desktop: sem escala, usa 100% da tela
        setScale(1);
        return;
      }

      // Mobile: calcula escala proporcional
      const scaleByWidth = windowWidth / width;
      const scaleByHeight = windowHeight / height;

      // Usa a menor escala para garantir que tudo caiba na tela (mantém proporção)
      const calculatedScale = Math.min(scaleByWidth, scaleByHeight);

      // Garante que a escala seja sempre válida (maior que 0)
      setScale(Math.max(calculatedScale, 0.1));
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
  }, [width, height]);

  // Estilo do container interno - sempre 100% no mobile
  const containerStyle = {
    width: '100%',
    height: '100%',
    position: 'relative',
  };

  // Estilo do wrapper externo
  const wrapperStyle = {
    width: '100vw',
    height: '100vh',
    overflow: isMobile ? 'auto' : 'hidden', // Permite scroll no mobile
    position: 'relative',
  };

  return {
    scale,
    isMobile,
    containerStyle,
    wrapperStyle,
  };
};
