import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';

const Slide3 = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

      <TitleHeader title="Reconhecimento do momento da empresa" />

      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4">
          <BigBox className="p-6 md:p-10">
            <p className="text-sm md:text-lg lg:text-xl font-light text-gray-200 leading-relaxed mb-4 md:mb-6">
              A empresa cresceu.<br />A complexidade operacional aumentou.<br />A demanda por tecnologia, integração e automação nunca foi tão alta.
            </p>
            <p className="text-sm md:text-lg lg:text-xl font-light text-gray-200 leading-relaxed">
              Esse cenário exige mais organização, previsibilidade e estrutura para sustentar o crescimento.
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide3;
