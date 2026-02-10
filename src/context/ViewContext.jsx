import { createContext, useContext, useState } from 'react';

const ViewContext = createContext();

export const ViewProvider = ({ children }) => {
  const [isMinimized, setIsMinimized] = useState(false);

  const toggleView = () => {
    setIsMinimized(!isMinimized);
  };

  return (
    <ViewContext.Provider value={{ isMinimized, toggleView }}>
      {children}
    </ViewContext.Provider>
  );
};

export const useView = () => {
  const context = useContext(ViewContext);
  if (!context) {
    throw new Error('useView must be used within a ViewProvider');
  }
  return context;
};
