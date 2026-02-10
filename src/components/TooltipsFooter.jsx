import { useState, useRef, useEffect } from 'react';

const Tooltip = ({ children, text, disableOnPopup = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState('center');
  const tooltipRef = useRef(null);
  const containerRef = useRef(null);

  // Verifica se há um popup aberto dentro do container
  useEffect(() => {
    if (disableOnPopup && isVisible && containerRef.current) {
      const checkPopup = () => {
        // Verifica se há um elemento com z-[60] (popup) dentro do container
        const popup = containerRef.current?.querySelector('[class*="z-[60]"]');
        if (popup) {
          setIsVisible(false);
        }
      };
      const interval = setInterval(checkPopup, 100);
      return () => clearInterval(interval);
    }
  }, [disableOnPopup, isVisible]);

  useEffect(() => {
    if (isVisible && tooltipRef.current && containerRef.current) {
      // Usa setTimeout para garantir que o tooltip foi renderizado
      setTimeout(() => {
        if (tooltipRef.current && containerRef.current) {
          const tooltip = tooltipRef.current;
          const container = containerRef.current;
          const rect = container.getBoundingClientRect();
          const tooltipRect = tooltip.getBoundingClientRect();
          
          // Calcula a posição central do tooltip
          const tooltipCenterX = rect.left + rect.width / 2;
          const tooltipLeft = tooltipCenterX - tooltipRect.width / 2;
          const tooltipRight = tooltipLeft + tooltipRect.width;
          
          // Verifica se está cortado nas bordas (com margem de segurança)
          const margin = 10;
          if (tooltipLeft < margin) {
            // Muito à esquerda, alinha à esquerda do botão
            setPosition('left');
          } else if (tooltipRight > window.innerWidth - margin) {
            // Muito à direita, alinha à direita do botão
            setPosition('right');
          } else {
            // Centralizado
            setPosition('center');
          }
        }
      }, 0);
    }
  }, [isVisible]);

  const getPositionClasses = () => {
    switch (position) {
      case 'left':
        return 'left-0 transform translate-x-0';
      case 'right':
        return 'right-0 transform translate-x-0';
      default:
        return 'left-1/2 transform -translate-x-1/2';
    }
  };

  const getArrowPositionClasses = () => {
    switch (position) {
      case 'left':
        return 'left-4';
      case 'right':
        return 'right-4';
      default:
        return 'left-1/2 transform -translate-x-1/2';
    }
  };

  const handleMouseEnter = () => {
    if (disableOnPopup && containerRef.current) {
      // Verifica se há popup aberto e visível antes de mostrar tooltip
      const popup = containerRef.current.querySelector('[class*="z-[60]"]');
      if (popup && popup.offsetParent !== null) {
        return; // Não mostra tooltip se popup estiver aberto e visível
      }
    }
    setIsVisible(true);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          ref={tooltipRef}
          className={`absolute bottom-full ${getPositionClasses()} mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap z-50 shadow-lg`}
        >
          {text}
          <div className={`absolute top-full ${getArrowPositionClasses()} -mt-1`}>
            <div className="border-4 border-transparent border-t-gray-900"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export const TooltipsFooter = {
  previousSlide: 'Slide anterior',
  nextSlide: 'Próximo slide',
  currentSlide: 'Avançar slide',
  download: 'Baixar apresentação',
  zoom: 'Ajustar zoom',
  timer: 'Ativar o cronômetro',
  keyboard: 'Atalhos mágicos',
  fullscreen: 'Apresentar em tela cheia / Sair do modo tela cheia',
};

export default Tooltip;
