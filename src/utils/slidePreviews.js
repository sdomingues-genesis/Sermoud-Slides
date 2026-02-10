// Função para obter o preview de cada slide
export const getSlidePreview = (slideNumber) => {
  // Preview do slide 1
  if (slideNumber === 1) {
    return {
      backgroundImage: 'url(https://i.postimg.cc/wv6gsJBT/TS-GN-BG2-Slide.png)',
      title: 'Apresentação X',
      subtitle: 'Subtítulo da apresentação',
      logo: 'https://i.postimg.cc/hvXF90RG/logotipo-genesis-branco.png',
    };
  }
  
  // Preview do slide 2
  if (slideNumber === 2) {
    return {
      backgroundImage: 'url(https://i.postimg.cc/wv6gsJBT/TS-GN-BG2-Slide.png)',
      title: 'Obrigado!',
      subtitle: null,
      logo: 'https://i.postimg.cc/0NnhF48x/SR-GN-Logo-Degrade-(png)-(1000x1000).png',
    };
  }
  
  // Preview do slide 3
  if (slideNumber === 3) {
    return {
      backgroundImage: 'url(https://i.postimg.cc/wv6gsJBT/TS-GN-BG2-Slide.png)',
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
