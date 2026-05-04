import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { RotateCcw, X } from 'lucide-react';
import { useZoom } from '../context/ZoomContext';

const ZoomSliderPopup = ({ isOpen, onClose, isFooterVisible, isMobile = false }) => {
  const { zoomLevel, setZoom, resetZoom } = useZoom();
  const [localZoom, setLocalZoom] = useState(zoomLevel);
  const popupRef = useRef(null);
  const timeoutRef = useRef(null);

  // Sincroniza o zoom local com o zoom do contexto
  useEffect(() => {
    setLocalZoom(zoomLevel);
  }, [zoomLevel]);

  // Fecha o popup quando o footer esconde
  useEffect(() => {
    if (!isFooterVisible) {
      onClose();
    }
  }, [isFooterVisible, onClose]);

  // Limpa timeout quando o popup fecha
  useEffect(() => {
    if (!isOpen && timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [isOpen]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleMouseLeave = () => {
    if (isOpen) {
      timeoutRef.current = setTimeout(() => {
        onClose();
      }, 3000);
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Detecta cliques fora do popup
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleSliderChange = (e) => {
    const newZoom = parseInt(e.target.value);
    setLocalZoom(newZoom);
    setZoom(newZoom);
  };

  if (!isOpen) return null;

  // Mobile: Modal no topo da tela
  if (isMobile) {
    return createPortal(
      <>
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
          onClick={onClose}
        />
        
        {/* Modal no topo da tela */}
        <div
          ref={popupRef}
          className="fixed top-4 left-4 right-4 z-[101]"
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <div 
            className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-4 w-full max-w-sm mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300 text-sm font-medium">Zoom</span>
                <button
                  onClick={onClose}
                  className="p-1 rounded hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
                  aria-label="Fechar"
                >
                  <X size={16} />
                </button>
              </div>
              
              <div className="flex items-center justify-between mb-1">
                <span className="text-blue-500 text-sm font-semibold">{localZoom}%</span>
              </div>
              
              <div className="relative">
                <input
                  type="range"
                  min="50"
                  max="150"
                  step="5"
                  value={localZoom}
                  onChange={handleSliderChange}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((localZoom - 50) / 100) * 100}%, #374151 ${((localZoom - 50) / 100) * 100}%, #374151 100%)`,
                  }}
                />
              </div>
              
              <div className="flex justify-between text-xs text-gray-400">
                <span>50%</span>
                <span className="text-blue-500 font-medium">100%</span>
                <span>150%</span>
              </div>
              
              {/* Botão de resetar zoom */}
              <button
                onClick={() => {
                  resetZoom();
                  onClose();
                }}
                className="w-full mt-3 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-500 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 text-sm font-medium"
              >
                <RotateCcw size={16} />
                <span>Resetar Zoom</span>
              </button>
            </div>
          </div>
        </div>
      </>,
      document.body
    );
  }

  // Desktop: Popup relativo ao botão
  return (
    <div
      ref={popupRef}
      className="absolute bottom-full right-0 mb-2 bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-4 z-[60] min-w-[200px]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-300 text-sm font-medium">Zoom</span>
          <span className="text-blue-500 text-sm font-semibold">{localZoom}%</span>
        </div>
        
        <div className="relative">
          <input
            type="range"
            min="50"
            max="150"
            step="5"
            value={localZoom}
            onChange={handleSliderChange}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((localZoom - 50) / 100) * 100}%, #374151 ${((localZoom - 50) / 100) * 100}%, #374151 100%)`,
            }}
          />
        </div>
        
        <div className="flex justify-between text-xs text-gray-400">
          <span>50%</span>
          <span className="text-blue-500 font-medium">100%</span>
          <span>150%</span>
        </div>
        
        {/* Botão de resetar zoom */}
        <button
          onClick={() => {
            resetZoom();
            onClose();
          }}
          className="w-full mt-3 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-500 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 text-sm font-medium"
        >
          <RotateCcw size={16} />
          <span>Resetar Zoom</span>
        </button>
      </div>
    </div>
  );
};

export default ZoomSliderPopup;
