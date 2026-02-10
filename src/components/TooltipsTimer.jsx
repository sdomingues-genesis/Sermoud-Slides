import { useState, useRef, useEffect } from 'react';

const Tooltip = ({ children, text }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState('center');
  const tooltipRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (isVisible && tooltipRef.current && containerRef.current) {
      setTimeout(() => {
        if (tooltipRef.current && containerRef.current) {
          const tooltip = tooltipRef.current;
          const container = containerRef.current;
          const rect = container.getBoundingClientRect();
          const tooltipRect = tooltip.getBoundingClientRect();
          
          const tooltipCenterX = rect.left + rect.width / 2;
          const tooltipLeft = tooltipCenterX - tooltipRect.width / 2;
          const tooltipRight = tooltipLeft + tooltipRect.width;
          
          const margin = 10;
          if (tooltipLeft < margin) {
            setPosition('left');
          } else if (tooltipRight > window.innerWidth - margin) {
            setPosition('right');
          } else {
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

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          ref={tooltipRef}
          className={`absolute bottom-full ${getPositionClasses()} mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap z-[60] shadow-lg`}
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

export const TooltipsTimer = {
  play: 'Play',
  pause: 'Pausar',
  close: 'Fechar',
  reset: 'Zerar',
};

export default Tooltip;
