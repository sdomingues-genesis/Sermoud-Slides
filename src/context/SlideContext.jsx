import { createContext, useContext, useState } from 'react';

const SlideContext = createContext();

// Importa dinamicamente todos os arquivos de slide
const slideModules = import.meta.glob('../slides/*.jsx', { eager: true });

// Cria uma lista ordenada numericamente de todos os slides existentes
// Retorna array de objetos: { index: número sequencial (1,2,3...), fileName: nome do arquivo, component: componente React, originalNumber: número original }
const getOrderedSlides = () => {
  const slides = [];
  
  Object.keys(slideModules).forEach(path => {
    // Extrai o nome do arquivo do path (ex: ../slides/Slide16.jsx -> Slide16.jsx)
    const fileName = path.split('/').pop();
    const match = fileName.match(/(?:slide|Slide)(\d+)\.jsx$/i);
    
    if (match) {
      const originalNumber = parseInt(match[1], 10);
      const component = slideModules[path].default;
      
      if (component) {
        slides.push({
          fileName,
          originalNumber,
          component,
        });
      }
    }
  });
  
  // Ordena numericamente pelo número do slide (1, 2, 3, ...)
  slides.sort((a, b) => a.originalNumber - b.originalNumber);
  
  // Adiciona índice sequencial (1, 2, 3, ...)
  return slides.map((slide, index) => ({
    ...slide,
    index: index + 1,
  }));
};

// Cache da lista ordenada
const orderedSlides = getOrderedSlides();

// Função para obter slide por índice sequencial
const getSlideByIndex = (index) => {
  return orderedSlides.find(slide => slide.index === index);
};

export const SlideProvider = ({ children }) => {
  const [currentSlide, setCurrentSlide] = useState(null); // null = home, 1 = índice sequencial do primeiro slide, etc.
  // Total de slides reais baseado nos arquivos existentes (ordenados numericamente)
  const totalSlides = orderedSlides.length;

  const goToSlide = (slideIndex) => {
    // slideIndex é o índice sequencial (1, 2, 3, ...)
    if (slideIndex >= 1 && slideIndex <= totalSlides) {
      setCurrentSlide(slideIndex);
    }
  };

  const goToHome = () => {
    setCurrentSlide(null);
  };

  const goToNextSlide = () => {
    if (currentSlide === null && totalSlides > 0) {
      goToSlide(1);
    } else if (currentSlide !== null && currentSlide < totalSlides) {
      goToSlide(currentSlide + 1);
    }
  };

  const goToPreviousSlide = () => {
    if (currentSlide === null) {
      return; // Não faz nada se estiver na home
    } else if (currentSlide > 1) {
      goToSlide(currentSlide - 1);
    } else {
      goToHome(); // Se estiver no slide 1, volta para home
    }
  };

  // Verifica se pode avançar
  const canGoNext = () => {
    if (currentSlide === null) {
      return totalSlides > 0; // Pode ir para primeiro slide se houver slides
    }
    return currentSlide < totalSlides;
  };

  // Verifica se pode voltar
  const canGoPrevious = () => {
    if (currentSlide === null) {
      return false; // Não pode voltar se estiver na home
    }
    // Só pode voltar se não estiver no primeiro slide E houver mais de um slide
    return currentSlide > 1 && totalSlides > 1;
  };

  return (
    <SlideContext.Provider value={{
      currentSlide,
      goToSlide,
      goToHome,
      goToNextSlide,
      goToPreviousSlide,
      totalSlides,
      canGoNext: canGoNext(),
      canGoPrevious: canGoPrevious(),
      getSlideByIndex,
      orderedSlides,
    }}>
      {children}
    </SlideContext.Provider>
  );
};

export const useSlide = () => {
  const context = useContext(SlideContext);
  if (!context) {
    throw new Error('useSlide must be used within a SlideProvider');
  }
  return context;
};
