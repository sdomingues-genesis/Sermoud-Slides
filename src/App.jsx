import { useState, useEffect, useRef } from 'react';
import { ViewProvider, useView } from './context/ViewContext';
import { TimerProvider, useTimer } from './context/TimerContext';
import { EffectsProvider, useEffects } from './context/EffectsContext';
import { SlideProvider, useSlide } from './context/SlideContext';
import { ZoomProvider, useZoom } from './context/ZoomContext';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useVideoScale } from './hooks/useVideoScale';
import { useSwipe } from './hooks/useSwipe';
import MaxView from './views/MaxView';
import MinView from './views/MinView';
import Timer from './components/Timer';
import Confetti from './components/Confetti';
import RestMode from './components/RestMode';
import FooterControls from './components/FooterControls';
import SideView from './components/SideView';
import PanHandler from './components/PanHandler';
import { BG_SLIDES_URL } from './assets/branding';

const AppContent = () => {
  const { isMinimized, toggleView } = useView();
  const { currentSlide, goToNextSlide, goToPreviousSlide, canGoNext, canGoPrevious, totalSlides, getSlideByIndex } = useSlide();
  const { isTimerVisible, toggleTimer } = useTimer();
  const { isBlurred, toggleBlur, isRestMode, toggleRestMode, confettiKey, triggerConfetti } = useEffects();
  const { zoomLevel, panPosition } = useZoom();
  const { scale, isMobile, containerStyle, wrapperStyle } = useVideoScale({
    width: 1920,
    height: 1080,
  });
  const [isFading, setIsFading] = useState(false);
  const [displayedSlide, setDisplayedSlide] = useState(currentSlide);
  const lastSlideRef = useRef(null); // Ref para rastrear se já disparou confetes nesta página
  const toggleQRCodeRef = useRef(null); // Ref para função de toggle do QR Code

  // Hook para detectar swipe (deslizar)
  const swipeHandlers = useSwipe({
    onSwipeLeft: () => {
      // Swipe para esquerda = próximo slide
      if (canGoNext) {
        goToNextSlide();
      }
    },
    onSwipeRight: () => {
      // Swipe para direita = slide anterior
      if (canGoPrevious) {
        goToPreviousSlide();
      }
    },
    minSwipeDistance: 50,
  });

  // Função para alternar fullscreen do navegador (F11)
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        // Entrar em fullscreen
        await document.documentElement.requestFullscreen();
      } else {
        // Sair de fullscreen
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error('Erro ao alternar fullscreen:', error);
    }
  };

  // Função para alternar QR Code
  const toggleQRCode = () => {
    if (toggleQRCodeRef.current) {
      toggleQRCodeRef.current();
    }
  };

  // Detectar mudanças no slide e aplicar fade out/in
  useEffect(() => {
    if (currentSlide !== displayedSlide) {
      setIsFading(true);
      const timer = setTimeout(() => {
        setDisplayedSlide(currentSlide);
        setIsFading(false);
      }, 300); // Duração do fade out
      return () => clearTimeout(timer);
    }
  }, [currentSlide, displayedSlide]);

  // Disparar 5 confetes quando chegar na última página (apenas uma vez)
  useEffect(() => {
    if (currentSlide === totalSlides && currentSlide !== null && lastSlideRef.current !== currentSlide) {
      lastSlideRef.current = currentSlide; // Marca que já disparou para este slide

      // Dispara 5 confetes com pequeno delay entre cada um
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          triggerConfetti();
        }, i * 200); // 200ms entre cada confete
      }
    }

    // Reset quando sair da última página
    if (currentSlide !== totalSlides) {
      lastSlideRef.current = null;
    }
  }, [currentSlide, totalSlides, triggerConfetti]);

  useKeyboardShortcuts({
    onKeyC: triggerConfetti,
    onKeyB: toggleBlur,
    onKeyT: toggleTimer,
    onKeyO: () => {
      if (!isRestMode) {
        toggleRestMode();
      }
    },
    onKeyM: toggleView,
    onKeyF: toggleFullscreen,
    onKeyQ: toggleQRCode,
    onArrowLeft: () => {
      if (canGoPrevious) {
        goToPreviousSlide();
      }
    },
    onArrowRight: () => {
      if (canGoNext) {
        goToNextSlide();
      }
    },
    disabled: isRestMode,
  });

  // Se há um slide ativo, mostra o slide, senão mostra a home
  const renderMainContent = () => {
    if (displayedSlide !== null) {
      const slideData = getSlideByIndex(displayedSlide);
      if (slideData && slideData.component) {
        const CurrentSlideComponent = slideData.component;
        return <CurrentSlideComponent />;
      }
    }
    // Home (MaxView ou MinView)
    return isMinimized ? <MinView /> : <MaxView />;
  };

  // SideView aparece quando minimizado (tanto na home quanto nas páginas)
  const showSideView = isMinimized;

  return (
    <>
      {/* Wrapper principal - funciona como container de vídeo */}
      <div 
        style={wrapperStyle}
        {...swipeHandlers}
      >
        {/* Background image estático que não faz fade durante transições - apenas quando há slides ativos */}
        {displayedSlide !== null && (
          <div
            className="fixed bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${BG_SLIDES_URL})`,
              inset: 0,
              zIndex: 0,
              filter: isBlurred ? 'blur(8px)' : 'none',
              transition: 'filter 0.3s ease-out',
            }}
          />
        )}

        {/* Container interno */}
        <div 
          style={{
            ...containerStyle,
            backgroundColor: displayedSlide === null ? '#000000' : 'transparent',
            zIndex: 1,
            minHeight: isMobile ? '100vh' : '100%',
          }}
        >
          {/* Área principal (90% quando minimizado, 100% quando não) */}
          <PanHandler>
            <div
              className={showSideView ? 'w-[90%]' : 'w-full'}
              style={{
                position: 'relative',
                minHeight: isMobile ? '100vh' : '100vh',
                zIndex: 1,
                overflow: isMobile ? 'visible' : 'hidden',
              }}
            >
              <div
                style={{
                  transform: `translate(${panPosition.x}px, ${panPosition.y}px) scale(${zoomLevel / 100})`,
                  transformOrigin: 'top left',
                  width: `${100 / (zoomLevel / 100)}%`,
                  minHeight: `${100 / (zoomLevel / 100)}%`,
                  transition: zoomLevel === 100 && panPosition.x === 0 && panPosition.y === 0
                    ? 'transform 0.2s ease-out, width 0.2s ease-out, min-height 0.2s ease-out'
                    : 'none',
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    opacity: isFading ? 0 : 1,
                    animation: !isFading && displayedSlide !== null
                      ? 'fadeIn 0.4s ease-out forwards'
                      : 'none',
                    filter: isBlurred ? 'blur(8px)' : 'none',
                    transition: isFading
                      ? 'opacity 0.3s ease-out'
                      : isBlurred
                        ? 'filter 0.3s ease-out'
                        : 'opacity 0.3s ease-out, filter 0.3s ease-out',
                  }}
                >
                  {renderMainContent()}
                </div>
              </div>
            </div>
          </PanHandler>

          {/* SideView aparece quando minimizado (tanto na home quanto em modo de apresentação) */}
          {showSideView && <SideView />}
        </div>
      </div>
      <FooterControls
        toggleFullscreen={toggleFullscreen}
        toggleQRCodeRef={toggleQRCodeRef}
      />
      {isTimerVisible && <Timer />}
      <Confetti trigger={confettiKey} />
      {isRestMode && <RestMode />}
    </>
  );
};

function App() {
  return (
    <ViewProvider>
      <TimerProvider>
        <EffectsProvider>
          <ZoomProvider>
            <SlideProvider>
              <AppContent />
            </SlideProvider>
          </ZoomProvider>
        </EffectsProvider>
      </TimerProvider>
    </ViewProvider>
  );
}

export default App;
