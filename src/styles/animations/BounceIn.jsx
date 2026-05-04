import { useEffect, useState } from 'react';

/**
 * Componente BounceIn - Anima elementos com efeito bounce
 * @param {number} delay - Delay em milissegundos antes de iniciar a animação
 * @param {number} duration - Duração da animação em milissegundos
 * @param {React.ReactNode} children - Elementos a serem animados
 * @param {string} className - Classes CSS adicionais
 */
const BounceIn = ({ delay = 0, duration = 800, children, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        animation: isVisible ? `bounceIn ${duration}ms ease-out forwards` : 'none',
      }}
    >
      {children}
    </div>
  );
};

export default BounceIn;
