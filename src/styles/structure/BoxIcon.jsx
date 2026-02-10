import { Circle } from 'lucide-react';

const BoxIcon = ({ 
  icon: Icon = Circle, 
  size = 64, 
  bgColor = 'bg-teal-500/20', 
  iconColor = 'text-teal-500',
  rounded = 'rounded-xl',
  className = ''
}) => {
  // Se rounded for 'full', usa border-radius completo (círculo)
  const borderRadius = rounded === 'full' ? 'rounded-full' : rounded;
  
  return (
    <div
      className={`${bgColor} ${borderRadius} flex items-center justify-center flex-shrink-0 ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        minHeight: `${size}px`,
      }}
    >
      <Icon 
        className={iconColor}
        size={size * 0.5} // Ícone com 50% do tamanho do container
      />
    </div>
  );
};

export default BoxIcon;
