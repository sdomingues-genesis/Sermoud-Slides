import { useEffects } from '../context/EffectsContext';
import { LOGO_URL } from '../assets/branding';

const MaxView = () => {
  const { isBlurred } = useEffects();
  
  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative">
      {/* Logo centralizada */}
      <div className={`flex items-center justify-center ${isBlurred ? 'blur-sm transition-all duration-300' : 'transition-all duration-300'}`}>
        <img
          src={LOGO_URL}
          alt="Logo"
          className="max-w-[240px] max-h-[240px] object-contain"
        />
      </div>
    </div>
  );
};

export default MaxView;
