import FadeIn from './FadeIn';
import SlideIn from './SlideIn';
import ZoomIn from './ZoomIn';
import BounceIn from './BounceIn';

/**
 * Componente AnimatedContainer - Wrapper genérico que permite combinar animações
 * @param {string} animation - Tipo de animação: 'fade', 'slide', 'zoom', 'bounce'
 * @param {string} direction - Direção para slide (apenas se animation='slide'): 'top', 'bottom', 'left', 'right'
 * @param {number} delay - Delay em milissegundos antes de iniciar a animação
 * @param {number} duration - Duração da animação em milissegundos
 * @param {React.ReactNode} children - Elementos a serem animados
 * @param {string} className - Classes CSS adicionais
 */
const AnimatedContainer = ({ 
  animation = 'fade', 
  direction = 'bottom',
  delay = 0, 
  duration = 600, 
  children, 
  className = '' 
}) => {
  const props = { delay, duration, className };

  switch (animation) {
    case 'slide':
      return <SlideIn direction={direction} {...props}>{children}</SlideIn>;
    case 'zoom':
      return <ZoomIn {...props}>{children}</ZoomIn>;
    case 'bounce':
      return <BounceIn {...props}>{children}</BounceIn>;
    case 'fade':
    default:
      return <FadeIn {...props}>{children}</FadeIn>;
  }
};

export default AnimatedContainer;
