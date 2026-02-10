import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSlide } from '../context/SlideContext';

const EdgeNavigation = () => {
  const [isLeftHovered, setIsLeftHovered] = useState(false);
  const [isRightHovered, setIsRightHovered] = useState(false);
  const { currentSlide, goToPreviousSlide, goToNextSlide, canGoPrevious, canGoNext } = useSlide();

  // Só mostra a navegação se estiver em um slide (não na home) e se houver navegação disponível
  const showNavigation = currentSlide !== null;

  const handleLeftClick = () => {
    if (showNavigation && canGoPrevious) {
      goToPreviousSlide();
    }
  };

  const handleRightClick = () => {
    if (showNavigation && canGoNext) {
      goToNextSlide();
    }
  };

  // Detecta quando o mouse está nas bordas (15% de cada lado)
  useEffect(() => {
    const handleMouseMove = (e) => {
      const windowWidth = window.innerWidth;
      const leftThreshold = windowWidth * 0.15;
      const rightThreshold = windowWidth * 0.85;

      if (showNavigation) {
        setIsLeftHovered(e.clientX <= leftThreshold && canGoPrevious);
        setIsRightHovered(e.clientX >= rightThreshold && canGoNext);
      } else {
        setIsLeftHovered(false);
        setIsRightHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [showNavigation, canGoPrevious, canGoNext]);

  if (!showNavigation) return null;

  return (
    <>
      {/* Área de navegação esquerda */}
      <div
        className={`fixed left-0 top-0 bottom-0 w-[15%] z-30 transition-opacity duration-300 ${
          isLeftHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={handleLeftClick}
        onMouseEnter={() => setIsLeftHovered(true)}
        onMouseLeave={() => setIsLeftHovered(false)}
      >
        <div className="h-full flex items-center justify-start pl-8">
          <div className="bg-black/60 backdrop-blur-sm rounded-r-full px-6 py-4 border-r-2 border-teal-500/50 hover:border-teal-500 transition-colors duration-200 cursor-pointer">
            <ChevronLeft size={32} className="text-teal-500" />
          </div>
        </div>
      </div>

      {/* Área de navegação direita */}
      <div
        className={`fixed right-0 top-0 bottom-0 w-[15%] z-30 transition-opacity duration-300 ${
          isRightHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={handleRightClick}
        onMouseEnter={() => setIsRightHovered(true)}
        onMouseLeave={() => setIsRightHovered(false)}
      >
        <div className="h-full flex items-center justify-end pr-8">
          <div className="bg-black/60 backdrop-blur-sm rounded-l-full px-6 py-4 border-l-2 border-teal-500/50 hover:border-teal-500 transition-colors duration-200 cursor-pointer">
            <ChevronRight size={32} className="text-teal-500" />
          </div>
        </div>
      </div>
    </>
  );
};

export default EdgeNavigation;
