import { useState } from 'react';

/**
 * Componente HoverLift - Eleva elemento no hover
 * @param {number} lift - Distância de elevação em pixels (padrão: -5px)
 * @param {string} transition - Duração da transição (padrão: '0.3s ease')
 * @param {React.ReactNode} children - Elementos a serem animados
 * @param {string} className - Classes CSS adicionais
 */
const HoverLift = ({ 
  lift = -5, 
  transition = '0.3s ease', 
  children, 
  className = '' 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? `translateY(${lift}px)` : 'translateY(0)',
        transition: transition,
        cursor: 'pointer',
        display: 'inline-block',
      }}
    >
      {children}
    </div>
  );
};

export default HoverLift;
