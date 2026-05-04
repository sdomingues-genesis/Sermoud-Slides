/**
 * Componente Shake - Aplica animação shake contínua
 * @param {number} intensity - Intensidade do shake (padrão: 1, valores maiores = mais intenso)
 * @param {number} duration - Duração de cada ciclo em segundos (padrão: 0.5s)
 * @param {React.ReactNode} children - Elementos a serem animados
 * @param {string} className - Classes CSS adicionais
 */
const Shake = ({ 
  intensity = 1, 
  duration = 0.5, 
  children, 
  className = '' 
}) => {
  return (
    <div
      className={className}
      style={{
        animation: `shake ${duration}s infinite`,
        display: 'inline-block',
        transformOrigin: 'center',
      }}
    >
      {children}
    </div>
  );
};

export default Shake;
