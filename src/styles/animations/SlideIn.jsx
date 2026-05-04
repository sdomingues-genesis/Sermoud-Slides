import { useEffect, useState } from 'react';

/**
 * Componente SlideIn - Anima elementos deslizando de uma direção
 * @param {string} direction - Direção do slide: 'top', 'bottom', 'left', 'right'
 * @param {number} delay - Delay em milissegundos antes de iniciar a animação
 * @param {number} duration - Duração da animação em milissegundos
 * @param {React.ReactNode} children - Elementos a serem animados
 * @param {string} className - Classes CSS adicionais
 */
const SlideIn = ({ 
  direction = 'bottom', 
  delay = 0, 
  duration = 600, 
  children, 
  className = '' 
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const animationMap = {
    top: 'slideInTop',
    bottom: 'slideInBottom',
    left: 'slideInLeft',
    right: 'slideInRight',
  };

  return (
    <div
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        animation: isVisible 
          ? `${animationMap[direction]} ${duration}ms ease-out forwards` 
          : 'none',
      }}
    >
      {children}
    </div>
  );
};

export default SlideIn;
