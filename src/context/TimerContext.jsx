import { createContext, useContext, useState } from 'react';

const TimerContext = createContext();

export const TimerProvider = ({ children }) => {
  const [isTimerVisible, setIsTimerVisible] = useState(false);

  const toggleTimer = () => {
    setIsTimerVisible(!isTimerVisible);
  };

  return (
    <TimerContext.Provider value={{ isTimerVisible, toggleTimer }}>
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};
