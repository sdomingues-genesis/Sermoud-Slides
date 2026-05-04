import { BG_SLIDES_URL, LOGO_URL } from '../assets/branding';

const bg = `url(${BG_SLIDES_URL})`;

// Função para obter o preview de cada slide
export const getSlidePreview = (slideNumber) => {
  // Preview do slide 1
  if (slideNumber === 1) {
    return {
      backgroundImage: bg,
      title: 'Apresentação X',
      subtitle: 'Subtítulo da apresentação',
      logo: LOGO_URL,
    };
  }
  
  // Preview do slide 2
  if (slideNumber === 2) {
    return {
      backgroundImage: bg,
      title: 'Obrigado!',
      subtitle: null,
      logo: LOGO_URL,
    };
  }
  
  // Preview do slide 3
  if (slideNumber === 3) {
    return {
      backgroundImage: bg,
      title: 'Slide 3',
      subtitle: null,
      logo: null,
    };
  }
  
  // Previews genéricos para outros slides (serão substituídos quando os slides forem criados)
  return {
    backgroundImage: null,
    title: `Slide ${slideNumber}`,
    subtitle: null,
    logo: null,
  };
};
