import { useState, useRef, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Download, Copy, Check } from 'lucide-react';
import { presentationInfo } from '../about/about';

const QRCodeModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const qrCodeRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Previne scroll do body quando modal está aberto
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleExport = () => {
    if (!qrCodeRef.current) return;

    // Cria um canvas para converter o SVG em PNG
    const svg = qrCodeRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    // Define tamanho do canvas (256x256)
    const size = 256;
    canvas.width = size;
    canvas.height = size;

    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      // Limpa o canvas e desenha a imagem
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, size, size);
      
      // Limpa a URL do blob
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
    
    // Define tamanho do canvas (256x256)
    const size = 256;
    canvas.width = size;
    canvas.height = size;

    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      // Limpa o canvas e desenha a imagem
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, size, size);
      
      // Limpa a URL do blob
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
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 100,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        style={{
          backgroundColor: '#1f2937',
          borderRadius: '0.5rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid #374151',
          overflow: 'hidden',
          width: '100%',
          maxWidth: '28rem',
          position: 'relative'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold text-white">QR Code do Formulário</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* QR Code */}
          <div className="flex justify-center mb-6">
            <div
              ref={qrCodeRef}
              className="bg-white p-4 rounded-lg"
            >
              <QRCodeSVG
                value={presentationInfo.url}
                size={256}
                level="H"
                includeMargin={false}
              />
            </div>
          </div>

          {/* Informações da apresentação */}
          <div className="mb-6 text-center">
            <h3 className="text-lg font-bold text-white mb-2">
              {presentationInfo.name}
            </h3>
            <p className="text-gray-400 text-sm mb-1">
              {presentationInfo.url}
            </p>
            <p className="text-gray-500 text-xs">
              Data: {presentationInfo.creationDate}
            </p>
          </div>

          {/* Botões */}
          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition-colors font-medium"
            >
              {copied ? (
                <>
                  <Check size={20} />
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <Copy size={20} />
                  <span>Copiar</span>
                </>
              )}
            </button>
            <button
              onClick={handleExport}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition-colors font-medium"
            >
              <Download size={20} />
              <span>Exportar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeModal;
