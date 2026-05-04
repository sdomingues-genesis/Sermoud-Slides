import { useState } from 'react';

/**
 * Componente HoverScale - Aplica scale no hover
 * @param {number} scale - Valor do scale no hover (padrão: 1.05)
 * @param {string} transition - Duração da transição (padrão: '0.3s ease')
 * @param {React.ReactNode} children - Elementos a serem animados
 * @param {string} className - Classes CSS adicionais
 */
const HoverScale = ({ 
  scale = 1.05, 
  transition = '0.3s ease', 
  children, 
  className = '' 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      className={`${className} rounded-full`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'inline-block',
        transform: isHovered ? `scale(${scale})` : 'scale(1)',
        transition: transition,
        cursor: 'pointer',
        transformOrigin: 'center',
        willChange: 'transform',
        overflow: 'hidden',
      }}
    >
      {children}
    </span>
  );
};

export default HoverScale;
