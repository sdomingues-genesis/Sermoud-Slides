import { createContext, useContext, useState } from 'react';

const EffectsContext = createContext();

export const EffectsProvider = ({ children }) => {
  const [isBlurred, setIsBlurred] = useState(false);
  const [isRestMode, setIsRestMode] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  const toggleBlur = () => {
    setIsBlurred(!isBlurred);
  };

  const toggleRestMode = () => {
    setIsRestMode(!isRestMode);
  };

  const triggerConfetti = () => {
    setConfettiKey((prev) => prev + 1);
  };

  return (
    <EffectsContext.Provider
      value={{
        isBlurred,
        toggleBlur,
        isRestMode,
        toggleRestMode,
        confettiKey,
        triggerConfetti,
      }}
    >
      {children}
    </EffectsContext.Provider>
  );
};

export const useEffects = () => {
  const context = useContext(EffectsContext);
  if (!context) {
    throw new Error('useEffects must be used within an EffectsProvider');
  }
  return context;
};
