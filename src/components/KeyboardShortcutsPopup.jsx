import { useRef, useEffect } from 'react';
import { PartyPopper, Grip, Timer, Moon, GalleryVertical, Maximize2, QrCode } from 'lucide-react';
import { useEffects } from '../context/EffectsContext';
import { useTimer } from '../context/TimerContext';

const KeyboardShortcutsPopup = ({ isOpen, onClose, isFooterVisible, toggleView, toggleFullscreen, toggleQRCode }) => {
  const popupRef = useRef(null);
  const timeoutRef = useRef(null);
  const { triggerConfetti, toggleBlur, toggleRestMode, isRestMode } = useEffects();
  const { toggleTimer } = useTimer();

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

  const handleShortcutClick = (key) => {
    switch (key) {
      case 'C':
        triggerConfetti();
        break;
      case 'B':
        toggleBlur();
        break;
      case 'T':
        toggleTimer();
        break;
      case 'O':
        if (!isRestMode) {
          toggleRestMode();
        }
        break;
      case 'M':
        toggleView?.();
        break;
      case 'F':
        toggleFullscreen?.();
        break;
      case 'Q':
        toggleQRCode?.();
        break;
      default:
        break;
    }
    onClose();
  };

  const shortcuts = [
    {
      icon: PartyPopper,
      name: 'Confete',
      key: 'C',
      onClick: () => handleShortcutClick('C'),
    },
    {
      icon: Grip,
      name: 'Desfoque',
      key: 'B',
      onClick: () => handleShortcutClick('B'),
    },
    {
      icon: Timer,
      name: 'Cronômetro',
      key: 'T',
      onClick: () => handleShortcutClick('T'),
    },
    {
      icon: Moon,
      name: 'Descanso',
      key: 'O',
      onClick: () => handleShortcutClick('O'),
    },
    {
      icon: GalleryVertical,
      name: 'Miniaturas',
      key: 'M',
      onClick: () => handleShortcutClick('M'),
    },
    {
      icon: Maximize2,
      name: 'Tela cheia',
      key: 'F',
      onClick: () => handleShortcutClick('F'),
    },
    {
      icon: QrCode,
      name: 'QR Code',
      key: 'Q',
      onClick: () => handleShortcutClick('Q'),
    },
  ];

  if (!isOpen) return null;

  return (
    <div
      ref={popupRef}
      className="absolute bottom-full right-0 mb-2 bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden z-[60] min-w-[200px]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {shortcuts.map((shortcut, index) => {
        const Icon = shortcut.icon;
        return (
          <div key={shortcut.key}>
            {index > 0 && <div className="h-px bg-gray-700"></div>}
            <button
              type="button"
              onClick={shortcut.onClick}
              className="w-full px-4 py-3 flex items-center gap-3 text-left text-gray-300 hover:bg-teal-500/20 hover:text-teal-500 transition-colors duration-200"
            >
              <Icon size={18} />
              <span className="flex-1 text-sm">{shortcut.name}</span>
              <div className="px-2 py-1 rounded bg-gray-900 text-white text-xs font-mono">
                {shortcut.key}
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default KeyboardShortcutsPopup;
