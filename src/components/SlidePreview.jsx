import { BG_SLIDES_URL } from '../assets/branding';

const SlidePreview = ({ slideData }) => {
  // Função para renderizar o componente do slide
  const renderSlideComponent = () => {
    if (slideData && slideData.component) {
      const SlideComponent = slideData.component;
      return <SlideComponent />;
    }
    // Preview genérico para slides ainda não criados
    return (
      <div className="w-full h-full bg-gray-800 flex items-center justify-center">
        <span className="text-gray-500 text-xs">Slide {slideData?.index || '?'}</span>
      </div>
    );
  };

  return (
    <div className="w-full h-full relative rounded overflow-hidden bg-black">
      {/* Background image para os slides */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${BG_SLIDES_URL})`,
          zIndex: 0,
        }}
      />
      
      {/* Container com escala reduzida para preview */}
      <div 
        className="absolute inset-0 origin-top-left"
        style={{
          transform: 'scale(0.1)',
          transformOrigin: 'top left',
          width: '1000%',
          height: '1000%',
          zIndex: 1,
        }}
      >
        {renderSlideComponent()}
      </div>
      
      {/* Número do slide no canto inferior direito */}
      <div className="absolute bottom-0 right-0 z-10 p-1">
        <span className="text-white text-[10px] font-semibold bg-black/70 px-1.5 py-0.5 rounded">
          {slideData?.index || '?'}
        </span>
      </div>
    </div>
  );
};

export default SlidePreview;
