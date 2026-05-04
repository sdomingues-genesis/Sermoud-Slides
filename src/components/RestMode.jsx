import { useEffect } from 'react';
import { useEffects } from '../context/EffectsContext';
import { REST_GIF_URL } from '../assets/branding';

const RestMode = () => {
  const { toggleRestMode } = useEffects();

  useEffect(() => {
    const handleClick = (event) => {
      // Não fecha se clicar no próprio gif
      if (event.target.tagName === 'IMG') {
        return;
      }
      toggleRestMode();
    };

    const handleKeyPress = () => {
      toggleRestMode();
    };

    // Pequeno delay para evitar fechar imediatamente ao abrir
    const timeout = setTimeout(() => {
      window.addEventListener('click', handleClick);
      window.addEventListener('keydown', handleKeyPress);
    }, 100);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [toggleRestMode]);

  return (
    <div className="fixed inset-0 bg-black z-[200] flex items-center justify-center">
      <img
        src={REST_GIF_URL}
        alt="Modo descanso"
        className="max-w-[400px] max-h-[400px] object-contain"
      />
    </div>
  );
};

export default RestMode;
