import { useEffect, useState } from 'react';
import { X, ExternalLink } from 'lucide-react';

const EmbedLinkModal = ({ isOpen, onClose, url, title = 'Aplicação' }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isOpen) {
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
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const marginPx = isMobile ? 8 : 56;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(6px)',
        padding: isMobile ? '8px' : '80px',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Incorporado: ${title}`}
    >
      <div
        className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-2 border-blue-500/50 bg-gray-900"
        style={{
          maxWidth: isMobile ? 'calc(100vw - 16px)' : 'calc(100vw - 160px)',
          maxHeight: isMobile ? 'calc(100vh - 16px)' : 'calc(100vh - 160px)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-black/60 hover:bg-black/80 text-white hover:text-blue-500 transition-colors border border-white/20 text-sm"
          >
            <ExternalLink size={16} />
            Abrir em nova aba
          </a>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-black/60 hover:bg-black/80 text-white hover:text-blue-500 transition-colors border border-white/20"
            aria-label="Fechar"
          >
            <X size={22} />
          </button>
        </div>
        <iframe
          src={url}
          title={title}
          className="absolute inset-0 w-full h-full border-0"
          allow="fullscreen"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
        />
      </div>
    </div>
  );
};

export default EmbedLinkModal;
