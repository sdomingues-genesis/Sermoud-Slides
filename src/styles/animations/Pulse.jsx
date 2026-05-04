/**
 * Componente Pulse - Aplica animação pulse contínua
 * @param {number} duration - Duração de cada ciclo em segundos (padrão: 2s)
 * @param {number} scale - Escala máxima do pulse (padrão: 1.05)
 * @param {React.ReactNode} children - Elementos a serem animados
 * @param {string} className - Classes CSS adicionais
 */
const Pulse = ({ 
  duration = 2, 
  scale = 1.05, 
  children, 
  className = '' 
}) => {
  return (
    <div
      className={className}
      style={{
        animation: `pulse ${duration}s ease-in-out infinite`,
        display: 'inline-block',
      }}
    >
      {children}
    </div>
  );
};

export default Pulse;
