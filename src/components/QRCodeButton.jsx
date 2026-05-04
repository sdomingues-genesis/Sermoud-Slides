import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { QrCode, X, Download, Copy, Check } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { presentationInfo } from '../about/about';

const QRCodeButton = ({ isFooterVisible, isOpen: controlledIsOpen, onToggle, isMobile = false }) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const setIsOpen = useCallback((value) => {
    if (controlledIsOpen === undefined) {
      setInternalIsOpen(value);
    } else if (onToggle) {
      onToggle();
    }
  }, [controlledIsOpen, onToggle]);
  const [copied, setCopied] = useState(false);
  const popupRef = useRef(null);
  const buttonRef = useRef(null);
  const timeoutRef = useRef(null);
  const qrCodeRef = useRef(null);
  const prevFooterVisibleRef = useRef(isFooterVisible);
  const setIsOpenRef = useRef(setIsOpen);

  // Atualiza a ref quando setIsOpen muda
  useEffect(() => {
    setIsOpenRef.current = setIsOpen;
  }, [setIsOpen]);

  // Fecha o popup quando o footer esconde
  useEffect(() => {
    const wasVisible = prevFooterVisibleRef.current;
    prevFooterVisibleRef.current = isFooterVisible;
    
    // Só fecha se o footer mudou de visível para invisível e o popup está aberto
    if (wasVisible && !isFooterVisible && isOpen) {
      setIsOpenRef.current(false);
    }
  }, [isFooterVisible, isOpen]);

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
        setIsOpen(false);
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

  const handleExport = () => {
    if (!qrCodeRef.current) return;

    const svg = qrCodeRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    const size = 256;
    canvas.width = size;
    canvas.height = size;

    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);
      
      canvas.toBlob((blob) => {
        if (!blob) {
          alert('Erro ao gerar imagem. Tente novamente.');
          return;
        }
        
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = `qrcode-${presentationInfo.name.toLowerCase().replace(/\s+/g, '-')}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
      }, 'image/png');
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      alert('Erro ao converter QR Code. Tente novamente.');
    };

    img.src = url;
  };

  const handleCopy = async () => {
    if (!qrCodeRef.current) return;

    const svg = qrCodeRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    const size = 256;
    canvas.width = size;
    canvas.height = size;

    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);
      
      canvas.toBlob(async (blob) => {
        if (!blob) {
          alert('Erro ao gerar imagem. Tente novamente.');
          return;
        }
        
        try {
          await navigator.clipboard.write([
            new ClipboardItem({
              'image/png': blob
            })
          ]);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
          console.error('Erro ao copiar:', err);
          alert('Erro ao copiar QR Code. Tente usar o botão Exportar.');
        }
      }, 'image/png');
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      alert('Erro ao converter QR Code. Tente novamente.');
    };

    img.src = url;
  };

  return (
    <>
      <div 
        className="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`${isMobile ? 'p-2' : 'p-3'} rounded-lg bg-gray-800/50 hover:bg-blue-500/20 text-gray-300 hover:text-blue-500 transition-colors duration-200`}
          aria-label="QR Code da apresentação"
        >
          <QrCode size={isMobile ? 20 : 24} />
        </button>

        {/* Desktop: Popup relativo ao botão */}
        {isOpen && !isMobile && (
          <div
            ref={popupRef}
            className="absolute bottom-full mb-2 right-0 w-[320px] bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden z-[60]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-gray-700">
              <h3 className="text-sm font-bold text-white">QR Code do Formulário</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
                aria-label="Fechar"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content */}
            <div className="p-4">
              {/* QR Code */}
              <div className="flex justify-center mb-4">
                <div
                  ref={qrCodeRef}
                  className="bg-white p-2 rounded-lg"
                >
                  <QRCodeSVG
                    value={presentationInfo.url}
                    size={180}
                    level="H"
                    includeMargin={false}
                  />
                </div>
              </div>

              {/* Informações da apresentação */}
              <div className="mb-4 text-center">
                <h4 className="text-sm font-bold text-white mb-1">
                  {presentationInfo.name}
                </h4>
                <p className="text-gray-400 text-xs mb-1 break-all">
                  {presentationInfo.url}
                </p>
                <p className="text-gray-500 text-xs">
                  Data: {presentationInfo.creationDate}
                </p>
              </div>

              {/* Botões */}
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-500 text-white rounded-lg transition-colors text-sm font-medium"
                >
                  {copied ? (
                    <>
                      <Check size={16} />
                      <span>Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleExport}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-500 text-white rounded-lg transition-colors text-sm font-medium"
                >
                  <Download size={16} />
                  <span>Exportar</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile: Modal no topo da tela */}
      {isOpen && isMobile ? createPortal(
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
            onClick={() => setIsOpen(false)}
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
              className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden w-full max-w-sm mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-3 border-b border-gray-700">
                <h3 className="text-sm font-bold text-white">QR Code do Formulário</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
                  aria-label="Fechar"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Content */}
              <div className="p-4">
                {/* QR Code */}
                <div className="flex justify-center mb-4">
                  <div
                    ref={qrCodeRef}
                    className="bg-white p-2 rounded-lg"
                  >
                    <QRCodeSVG
                      value={presentationInfo.url}
                      size={180}
                      level="H"
                      includeMargin={false}
                    />
                  </div>
                </div>

                {/* Informações da apresentação */}
                <div className="mb-4 text-center">
                  <h4 className="text-sm font-bold text-white mb-1">
                    {presentationInfo.name}
                  </h4>
                  <p className="text-gray-400 text-xs mb-1 break-all">
                    {presentationInfo.url}
                  </p>
                  <p className="text-gray-500 text-xs">
                    Data: {presentationInfo.creationDate}
                  </p>
                </div>

                {/* Botões */}
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-500 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    {copied ? (
                      <>
                        <Check size={16} />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleExport}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-500 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    <Download size={16} />
                    <span>Exportar</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>,
        document.body
      ) : null}
    </>
  );
};

export default QRCodeButton;
