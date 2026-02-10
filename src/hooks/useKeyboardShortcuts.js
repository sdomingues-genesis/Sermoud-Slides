import { useEffect } from 'react';

export const useKeyboardShortcuts = ({
  onKeyC,
  onKeyB,
  onKeyT,
  onKeyO,
  onKeyM,
  onKeyF,
  onKeyQ,
  onArrowLeft,
  onArrowRight,
  disabled = false,
}) => {
  useEffect(() => {
    if (disabled) return;

    const handleKeyPress = (event) => {
      // Ignora se estiver digitando em um input
      if (
        event.target.tagName === 'INPUT' ||
        event.target.tagName === 'TEXTAREA' ||
        event.target.isContentEditable
      ) {
        return;
      }

      const key = event.key.toLowerCase();

      switch (key) {
        case 'c':
          // Só dispara se não estiver com Ctrl, Alt ou Meta pressionados
          if (!event.ctrlKey && !event.altKey && !event.metaKey) {
            event.preventDefault();
            onKeyC?.();
          }
          break;
        case 'b':
          event.preventDefault();
          onKeyB?.();
          break;
        case 't':
          event.preventDefault();
          onKeyT?.();
          break;
        case 'o':
          event.preventDefault();
          onKeyO?.();
          break;
        case 'm':
          event.preventDefault();
          onKeyM?.();
          break;
        case 'f':
          event.preventDefault();
          onKeyF?.();
          break;
        case 'q':
          event.preventDefault();
          onKeyQ?.();
          break;
        default:
          // Verifica setas do teclado
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            onArrowLeft?.();
          } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            onArrowRight?.();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [onKeyC, onKeyB, onKeyT, onKeyO, onKeyM, onKeyF, onKeyQ, onArrowLeft, onArrowRight, disabled]);
};
