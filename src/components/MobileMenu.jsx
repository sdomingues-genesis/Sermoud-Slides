import { useState, useEffect } from 'react';
import { Menu, X, ChevronLeft, ChevronRight, ZoomIn, Timer as TimerIcon, Keyboard, Play, GalleryVertical, Download, QrCode, Maximize2, Minimize2 } from 'lucide-react';
import { useView } from '../context/ViewContext';
import { useTimer } from '../context/TimerContext';
import { useSlide } from '../context/SlideContext';
import { useZoom } from '../context/ZoomContext';
import DownloadButton from './DownloadButton';
import QRCodeButton from './QRCodeButton';
import KeyboardShortcutsPopup from './KeyboardShortcutsPopup';
import ZoomSliderPopup from './ZoomSliderPopup';

const MobileMenu = ({ toggleFullscreen, toggleQRCodeRef, isFooterVisible }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { isMinimized, toggleView } = useView();
  const { isTimerVisible, toggleTimer } = useTimer();
  const { currentSlide, goToSlide, goToHome, goToNextSlide, goToPreviousSlide, totalSlides, canGoNext, canGoPrevious } = useSlide();
  const { zoomLevel } = useZoom();
  const [isKeyboardPopupOpen, setIsKeyboardPopupOpen] = useState(false);
  const [isZoomPopupOpen, setIsZoomPopupOpen] = useState(false);
  const [isQRCodeOpen, setIsQRCodeOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Expõe a função de toggle do QR Code
  useEffect(() => {
    if (toggleQRCodeRef) {
      toggleQRCodeRef.current = () => {
        setIsQRCodeOpen(prev => !prev);
      };
    }
  }, [toggleQRCodeRef]);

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

  const handlePlayClick = () => {
    if (currentSlide === null) {
      goToSlide(1);
    } else {
      goToHome();
    }
    setIsOpen(false);
  };

  const handleNavigation = (direction) => {
    if (direction === 'next' && canGoNext) {
      goToNextSlide();
    } else if (direction === 'prev' && canGoPrevious) {
      goToPreviousSlide();
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Botão hambúrguer */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 rounded-lg bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500 transition-colors duration-200"
        aria-label="Menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Menu lateral */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-50 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div
          className="absolute right-0 top-0 bottom-0 w-80 bg-gray-900/95 backdrop-blur-md overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Menu</h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navegação */}
            {currentSlide !== null && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Navegação</h3>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavigation('prev')}
                    disabled={!canGoPrevious}
                    className={`flex-1 p-3 rounded-lg transition-colors ${
                      canGoPrevious
                        ? 'bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500'
                        : 'bg-gray-800/30 text-gray-500 cursor-not-allowed opacity-50'
                    }`}
                  >
                    <ChevronLeft size={20} className="mx-auto" />
                  </button>
                  <button
                    type="button"
                    onClick={handlePlayClick}
                    className="flex-1 p-3 rounded-lg bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500 transition-colors"
                  >
                    <span className="text-sm">{currentSlide}/{totalSlides}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('next')}
                    disabled={!canGoNext}
                    className={`flex-1 p-3 rounded-lg transition-colors ${
                      canGoNext
                        ? 'bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500'
                        : 'bg-gray-800/30 text-gray-500 cursor-not-allowed opacity-50'
                    }`}
                  >
                    <ChevronRight size={20} className="mx-auto" />
                  </button>
                </div>
              </div>
            )}

            {/* Botão Play/Home */}
            {currentSlide === null && (
              <div className="mb-6">
                <button
                  type="button"
                  onClick={handlePlayClick}
                  className="w-full p-4 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center gap-2"
                >
                  <Play size={20} />
                  <span>Iniciar Apresentação</span>
                </button>
              </div>
            )}

            {/* Controles */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Controles</h3>
              
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsZoomPopupOpen(!isZoomPopupOpen)}
                  className="w-full p-3 rounded-lg bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500 transition-colors flex items-center gap-3"
                >
                  <ZoomIn size={20} />
                  <span>Zoom ({zoomLevel}%)</span>
                </button>
                <ZoomSliderPopup
                  isOpen={isZoomPopupOpen}
                  onClose={() => setIsZoomPopupOpen(false)}
                  isFooterVisible={isFooterVisible}
                />
              </div>

              <button
                type="button"
                onClick={toggleTimer}
                className="w-full p-3 rounded-lg bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500 transition-colors flex items-center gap-3"
              >
                <TimerIcon size={20} />
                <span>{isTimerVisible ? 'Ocultar' : 'Mostrar'} Cronômetro</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsKeyboardPopupOpen(!isKeyboardPopupOpen)}
                  className="w-full p-3 rounded-lg bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500 transition-colors flex items-center gap-3"
                >
                  <Keyboard size={20} />
                  <span>Atalhos de Teclado</span>
                </button>
                <KeyboardShortcutsPopup
                  isOpen={isKeyboardPopupOpen}
                  onClose={() => setIsKeyboardPopupOpen(false)}
                  isFooterVisible={isFooterVisible}
                  toggleView={toggleView}
                  toggleFullscreen={toggleFullscreen}
                  toggleQRCode={() => setIsQRCodeOpen(!isQRCodeOpen)}
                />
              </div>

              <button
                type="button"
                onClick={toggleView}
                className="w-full p-3 rounded-lg bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500 transition-colors flex items-center gap-3"
              >
                <GalleryVertical size={20} />
                <span>{isMinimized ? 'Mostrar' : 'Fechar'} Miniaturas</span>
              </button>

              <button
                type="button"
                onClick={() => toggleFullscreen?.()}
                className="w-full p-3 rounded-lg bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500 transition-colors flex items-center gap-3"
              >
                {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
                <span>{isFullscreen ? 'Sair' : 'Entrar'} em Tela Cheia</span>
              </button>
            </div>

            {/* Downloads e QR Code */}
            <div className="mt-6 space-y-2">
              <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Exportar</h3>
              
              <div className="space-y-2">
                <DownloadButton isFooterVisible={isFooterVisible || isOpen} />
                
                <QRCodeButton 
                  isFooterVisible={isFooterVisible || isOpen} 
                  isOpen={isQRCodeOpen}
                  onToggle={() => setIsQRCodeOpen(!isQRCodeOpen)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
