import { useState, useEffect } from 'react';
import { useSlide } from '../context/SlideContext';
import SlidePreview from './SlidePreview';

const SideView = () => {
  const { currentSlide, goToSlide, orderedSlides } = useSlide();
  const [isMobile, setIsMobile] = useState(false);

  // Detecta se é mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || window.innerHeight > window.innerWidth);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    window.addEventListener('orientationchange', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('orientationchange', checkMobile);
    };
  }, []);

  // Desktop: barra lateral fixa à direita
  if (!isMobile) {
    return (
      <div className="fixed right-0 top-0 bottom-0 w-[10%] bg-gray-900/80 backdrop-blur-sm border-l border-gray-700 overflow-y-auto custom-scrollbar z-20">
        <div className="p-4 space-y-3">
          {orderedSlides.map((slide) => (
            <div
              key={slide.index}
              onClick={() => goToSlide(slide.index)}
              className={`aspect-video rounded-lg border-2 transition-colors duration-200 cursor-pointer overflow-hidden ${
                currentSlide === slide.index
                  ? 'border-blue-500'
                  : 'border-gray-700 hover:border-blue-500'
              }`}
            >
              <SlidePreview slideData={slide} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Mobile: overlay acima dos rodapés
  return (
    <div 
      className="fixed inset-x-0 bg-gray-900/95 backdrop-blur-md border-t border-gray-700 overflow-y-auto custom-scrollbar z-50"
      style={{ 
        bottom: '112px', // Acima do Rodapé 1 (48px) + Rodapé 2 quando aberto (64px)
        maxHeight: 'calc(100vh - 112px)',
      }}
    >
      <div className="p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {orderedSlides.map((slide) => (
            <div
              key={slide.index}
              onClick={() => goToSlide(slide.index)}
              className={`aspect-video rounded-lg border-2 transition-colors duration-200 cursor-pointer overflow-hidden ${
                currentSlide === slide.index
                  ? 'border-blue-500 ring-2 ring-blue-500/50'
                  : 'border-gray-700 active:border-blue-500'
              }`}
            >
              <SlidePreview slideData={slide} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SideView;
