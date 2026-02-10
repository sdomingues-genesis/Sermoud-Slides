import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, Minimize2, Maximize2, Timer as TimerIcon, Keyboard, Play, GalleryVertical, Menu, X } from 'lucide-react';
import Tooltip, { TooltipsFooter } from './TooltipsFooter';
import { useView } from '../context/ViewContext';
import { useTimer } from '../context/TimerContext';
import { useSlide } from '../context/SlideContext';
import { useZoom } from '../context/ZoomContext';
import DownloadButton from './DownloadButton';
import QRCodeButton from './QRCodeButton';
import KeyboardShortcutsPopup from './KeyboardShortcutsPopup';
import ZoomSliderPopup from './ZoomSliderPopup';

const FooterControls = ({ toggleFullscreen, toggleQRCodeRef }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isKeyboardPopupOpen, setIsKeyboardPopupOpen] = useState(false);
  const [isZoomPopupOpen, setIsZoomPopupOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isQRCodeOpen, setIsQRCodeOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Estado do Rodapé 2 no mobile
  const { isMinimized, toggleView } = useView();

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

  // Expõe a função de toggle do QR Code para o App.jsx
  useEffect(() => {
    if (toggleQRCodeRef) {
      toggleQRCodeRef.current = () => {
        setIsQRCodeOpen(prev => !prev);
      };
    }
  }, [toggleQRCodeRef]);

  const { isTimerVisible, toggleTimer } = useTimer();
  const { currentSlide, goToSlide, goToHome, goToNextSlide, goToPreviousSlide, totalSlides, canGoNext, canGoPrevious } = useSlide();
  const { zoomLevel } = useZoom();
  const timeoutRef = useRef(null);
  const footerRef = useRef(null);
  const hoverAreaRef = useRef(null);
  const mobileFooter1Ref = useRef(null);
  const mobileFooter2Ref = useRef(null);
  
  // Calcula a porcentagem de progresso dos slides
  const progressPercentage = currentSlide === null 
    ? 0 
    : totalSlides > 0 
      ? (currentSlide / totalSlides) * 100 
      : 0;
  
  const handlePlayClick = () => {
    if (currentSlide === null) {
      goToSlide(1);
    } else {
      goToHome();
    }
  };

  // Monitora mudanças no estado de fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsVisible(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, 3000);
  };

  // Detecta cliques fora do footer (desktop)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isVisible &&
        !isMobile &&
        footerRef.current &&
        hoverAreaRef.current &&
        !footerRef.current.contains(event.target) &&
        !hoverAreaRef.current.contains(event.target)
      ) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
        setIsVisible(false);
      }
    };

    if (isVisible && !isMobile) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isVisible, isMobile]);

  // Detecta cliques na tela para fechar rodapés no mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMobile &&
        mobileFooter1Ref.current &&
        mobileFooter2Ref.current &&
        !mobileFooter1Ref.current.contains(event.target) &&
        !mobileFooter2Ref.current.contains(event.target)
      ) {
        // Fecha o Rodapé 2 (menu)
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobile) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMobile, isMobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Toggle do menu mobile (Rodapé 2)
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  return (
    <>
      {/* Área de detecção de hover na parte inferior (10% da tela) - apenas desktop */}
      {!isMobile && (
        <div
          ref={hoverAreaRef}
          className="fixed bottom-0 left-0 right-0 h-[10vh] z-40"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        />
      )}

      {/* Desktop: Footer único */}
      {!isMobile && (
        <footer
          ref={footerRef}
          className={`fixed bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm py-4 px-6 transition-transform duration-500 ease-in-out z-50 ${
            isVisible ? 'translate-y-0' : 'translate-y-full'
          }`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Barra de progresso com gradiente teal-500 */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gray-800/50">
            <div 
              className="h-full bg-gradient-to-r from-teal-500 via-teal-400 to-teal-500 transition-all duration-300 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between items-center">
            {/* Botões de navegação à esquerda */}
            <div className="flex items-center gap-2">
              {currentSlide !== null && (
                <Tooltip text={TooltipsFooter.previousSlide}>
                  <button
                    type="button"
                    onClick={goToPreviousSlide}
                    disabled={!canGoPrevious}
                    className={`p-3 rounded-lg transition-colors duration-200 ${
                      canGoPrevious
                        ? 'bg-gray-800/50 hover:bg-teal-500/20 text-gray-300 hover:text-teal-500'
                        : 'bg-gray-800/30 text-gray-500 cursor-not-allowed opacity-50'
                    }`}
                    aria-label="Voltar"
                  >
                    <ChevronLeft size={24} />
                  </button>
                </Tooltip>
              )}
              
              <Tooltip text={currentSlide === null ? "Iniciar apresentação" : "Voltar para home"}>
                <button
                  type="button"
                  onClick={handlePlayClick}
                  className={`rounded-lg bg-gray-800/50 hover:bg-teal-500/20 text-gray-300 hover:text-teal-500 transition-colors duration-200 ${
                    currentSlide === null ? 'p-3' : 'px-4 py-3'
                  }`}
                  aria-label={currentSlide === null ? "Iniciar apresentação" : "Voltar para home"}
                >
                  {currentSlide === null ? (
                    <Play size={24} />
                  ) : (
                    <span>{currentSlide}/{totalSlides}</span>
                  )}
                </button>
              </Tooltip>
              
              {currentSlide !== null && (
                <Tooltip text={TooltipsFooter.nextSlide}>
                  <button
                    type="button"
                    onClick={goToNextSlide}
                    disabled={!canGoNext}
                    className={`p-3 rounded-lg transition-colors duration-200 ${
                      canGoNext
                        ? 'bg-gray-800/50 hover:bg-teal-500/20 text-gray-300 hover:text-teal-500'
                        : 'bg-gray-800/30 text-gray-500 cursor-not-allowed opacity-50'
                    }`}
                    aria-label="Avançar"
                  >
                    <ChevronRight size={24} />
                  </button>
                </Tooltip>
              )}
            </div>
            
            {/* Outros botões à direita */}
            <div className="flex items-center gap-4">
              <Tooltip text={TooltipsFooter.download} disableOnPopup={true}>
                <DownloadButton isFooterVisible={isVisible} />
              </Tooltip>
              
              <Tooltip text="QR Code da apresentação" disableOnPopup={true}>
                <QRCodeButton 
                  isFooterVisible={isVisible} 
                  isOpen={isQRCodeOpen}
                  onToggle={() => setIsQRCodeOpen(!isQRCodeOpen)}
                />
              </Tooltip>
              
              <Tooltip text={TooltipsFooter.zoom} disableOnPopup={true}>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsZoomPopupOpen(!isZoomPopupOpen)}
                    className="p-3 rounded-lg bg-gray-800/50 hover:bg-teal-500/20 text-gray-300 hover:text-teal-500 transition-colors duration-200"
                    aria-label="Zoom"
                  >
                    <ZoomIn size={24} />
                  </button>
                  <ZoomSliderPopup
                    isOpen={isZoomPopupOpen}
                    onClose={() => setIsZoomPopupOpen(false)}
                    isFooterVisible={isVisible}
                  />
                </div>
              </Tooltip>
              
              <Tooltip text={isTimerVisible ? "Ocultar cronômetro" : TooltipsFooter.timer}>
                <button
                  type="button"
                  onClick={toggleTimer}
                  className="p-3 rounded-lg bg-gray-800/50 hover:bg-teal-500/20 text-gray-300 hover:text-teal-500 transition-colors duration-200"
                  aria-label="Cronômetro"
                >
                  <TimerIcon size={24} />
                </button>
              </Tooltip>
              
              <Tooltip text={TooltipsFooter.keyboard} disableOnPopup={true}>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsKeyboardPopupOpen(!isKeyboardPopupOpen)}
                    className="p-3 rounded-lg bg-gray-800/50 hover:bg-teal-500/20 text-gray-300 hover:text-teal-500 transition-colors duration-200"
                    aria-label="Teclado"
                  >
                    <Keyboard size={24} />
                  </button>
                  <KeyboardShortcutsPopup
                    isOpen={isKeyboardPopupOpen}
                    onClose={() => setIsKeyboardPopupOpen(false)}
                    isFooterVisible={isVisible}
                    toggleView={toggleView}
                    toggleFullscreen={toggleFullscreen}
                    toggleQRCode={() => setIsQRCodeOpen(!isQRCodeOpen)}
                  />
                </div>
              </Tooltip>
              
              <Tooltip text={isMinimized ? "Fechar miniaturas" : "Abrir miniaturas"}>
                <button
                  type="button"
                  name="sideviewbutton"
                  onClick={toggleView}
                  className="p-3 rounded-lg bg-gray-800/50 hover:bg-teal-500/20 text-gray-300 hover:text-teal-500 transition-colors duration-200"
                  aria-label={isMinimized ? "Fechar miniaturas" : "Abrir miniaturas"}
                >
                  <GalleryVertical size={24} />
                </button>
              </Tooltip>
              
              <Tooltip text={isFullscreen ? "Sair do modo tela cheia" : "Apresentar em tela cheia"}>
                <button
                  type="button"
                  onClick={() => toggleFullscreen?.()}
                  className="p-3 rounded-lg bg-gray-800/50 hover:bg-teal-500/20 text-gray-300 hover:text-teal-500 transition-colors duration-200"
                  aria-label={isFullscreen ? "Sair do modo tela cheia" : "Apresentar em tela cheia"}
                >
                  {isFullscreen ? <Minimize2 size={24} /> : <Maximize2 size={24} />}
                </button>
              </Tooltip>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile: Rodapé 1 (sempre visível) */}
      {isMobile && (
        <footer
          ref={mobileFooter1Ref}
          className="fixed bottom-0 left-0 right-0 bg-black/70 backdrop-blur-sm border-t border-gray-700/50 py-3 px-4 z-40"
        >
          {/* Barra de progresso */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gray-800/50">
            <div 
              className="h-full bg-gradient-to-r from-teal-500 via-teal-400 to-teal-500 transition-all duration-300 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>

          <div className="flex justify-between items-center">
            {/* Esquerda: Navegação + Número do slide */}
            <div className="flex items-center gap-2">
              {currentSlide !== null && (
                <button
                  type="button"
                  onClick={goToPreviousSlide}
                  disabled={!canGoPrevious}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    canGoPrevious
                      ? 'bg-gray-800/50 active:bg-teal-500/20 text-gray-300 active:text-teal-500'
                      : 'bg-gray-800/30 text-gray-500 opacity-50'
                  }`}
                  aria-label="Voltar"
                >
                  <ChevronLeft size={20} />
                </button>
              )}
              
              <button
                type="button"
                onClick={handlePlayClick}
                className={`rounded-lg bg-gray-800/50 active:bg-teal-500/20 text-gray-300 active:text-teal-500 transition-colors duration-200 ${
                  currentSlide === null ? 'p-2' : 'px-3 py-2'
                }`}
                aria-label={currentSlide === null ? "Iniciar apresentação" : "Voltar para home"}
              >
                {currentSlide === null ? (
                  <Play size={20} />
                ) : (
                  <span className="text-sm font-semibold">{currentSlide}/{totalSlides}</span>
                )}
              </button>
              
              {currentSlide !== null && (
                <button
                  type="button"
                  onClick={goToNextSlide}
                  disabled={!canGoNext}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    canGoNext
                      ? 'bg-gray-800/50 active:bg-teal-500/20 text-gray-300 active:text-teal-500'
                      : 'bg-gray-800/30 text-gray-500 opacity-50'
                  }`}
                  aria-label="Avançar"
                >
                  <ChevronRight size={20} />
                </button>
              )}
            </div>

            {/* Direita: Botão hambúrguer */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg bg-gray-800/50 active:bg-teal-500/20 text-gray-300 active:text-teal-500 transition-colors duration-200"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </footer>
      )}

      {/* Mobile: Rodapé 2 (expandível - menu com todos os controles) */}
      {isMobile && (
        <footer
          ref={mobileFooter2Ref}
          className={`fixed left-0 right-0 bg-black/80 backdrop-blur-sm border-t border-gray-700/50 py-3 px-4 transition-transform duration-300 ease-in-out z-30 ${
            isMobileMenuOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
          style={{ bottom: '64px' }}
        >
          <div className="flex items-center justify-around gap-2 flex-wrap">
            <Tooltip text={TooltipsFooter.download} disableOnPopup={true}>
              <DownloadButton isFooterVisible={isMobileMenuOpen} isMobile={true} />
            </Tooltip>
            
            <Tooltip text="QR Code da apresentação" disableOnPopup={true}>
              <QRCodeButton 
                isFooterVisible={isMobileMenuOpen} 
                isOpen={isQRCodeOpen}
                onToggle={() => setIsQRCodeOpen(!isQRCodeOpen)}
                isMobile={true}
              />
            </Tooltip>
            
            <Tooltip text={TooltipsFooter.zoom} disableOnPopup={true}>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsZoomPopupOpen(!isZoomPopupOpen)}
                  className="p-2 rounded-lg bg-gray-800/50 active:bg-teal-500/20 text-gray-300 active:text-teal-500 transition-colors duration-200"
                  aria-label="Zoom"
                >
                  <ZoomIn size={20} />
                </button>
                <ZoomSliderPopup
                  isOpen={isZoomPopupOpen}
                  onClose={() => setIsZoomPopupOpen(false)}
                  isFooterVisible={isMobileMenuOpen}
                  isMobile={true}
                />
              </div>
            </Tooltip>
            
            <Tooltip text={isTimerVisible ? "Ocultar cronômetro" : TooltipsFooter.timer}>
              <button
                type="button"
                onClick={toggleTimer}
                className="p-2 rounded-lg bg-gray-800/50 active:bg-teal-500/20 text-gray-300 active:text-teal-500 transition-colors duration-200"
                aria-label="Cronômetro"
              >
                <TimerIcon size={20} />
              </button>
            </Tooltip>
            
            <Tooltip text={TooltipsFooter.keyboard} disableOnPopup={true}>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsKeyboardPopupOpen(!isKeyboardPopupOpen)}
                  className="p-2 rounded-lg bg-gray-800/50 active:bg-teal-500/20 text-gray-300 active:text-teal-500 transition-colors duration-200"
                  aria-label="Teclado"
                >
                  <Keyboard size={20} />
                </button>
                <KeyboardShortcutsPopup
                  isOpen={isKeyboardPopupOpen}
                  onClose={() => setIsKeyboardPopupOpen(false)}
                  isFooterVisible={isMobileMenuOpen}
                  toggleView={toggleView}
                  toggleFullscreen={toggleFullscreen}
                  toggleQRCode={() => setIsQRCodeOpen(!isQRCodeOpen)}
                />
              </div>
            </Tooltip>
            
            <Tooltip text={isMinimized ? "Fechar miniaturas" : "Abrir miniaturas"}>
              <button
                type="button"
                name="sideviewbutton"
                onClick={toggleView}
                className="p-2 rounded-lg bg-gray-800/50 active:bg-teal-500/20 text-gray-300 active:text-teal-500 transition-colors duration-200"
                aria-label={isMinimized ? "Fechar miniaturas" : "Abrir miniaturas"}
              >
                <GalleryVertical size={20} />
              </button>
            </Tooltip>
            
            <Tooltip text={isFullscreen ? "Sair do modo tela cheia" : "Apresentar em tela cheia"}>
              <button
                type="button"
                onClick={() => toggleFullscreen?.()}
                className="p-2 rounded-lg bg-gray-800/50 active:bg-teal-500/20 text-gray-300 active:text-teal-500 transition-colors duration-200"
                aria-label={isFullscreen ? "Sair do modo tela cheia" : "Apresentar em tela cheia"}
              >
                {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
              </button>
            </Tooltip>
          </div>
        </footer>
      )}
    </>
  );
};

export default FooterControls;
