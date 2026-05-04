import { useState } from 'react';

/**
 * Componente HoverGlow - Aplica efeito de brilho no hover
 * @param {string} color - Cor do brilho (padrão: rgba(20, 184, 166, 0.8) - blue-500)
 * @param {string} transition - Duração da transição (padrão: '0.3s ease')
 * @param {React.ReactNode} children - Elementos a serem animados
 * @param {string} className - Classes CSS adicionais
 */
const HoverGlow = ({ 
  color = 'rgba(20, 184, 166, 0.8)', 
  transition = '0.3s ease', 
  children, 
  className = '' 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        boxShadow: isHovered
          ? `0 0 10px ${color}, 0 0 20px ${color}, 0 0 30px ${color}`
          : 'none',
        transition: transition,
        cursor: 'pointer',
        display: 'inline-block',
        borderRadius: 'inherit',
      }}
    >
      {children}
    </span>
  );
};

export default HoverGlow;
