import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';

const Slide6 = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

      <TitleHeader title="Estrutura do Plano" className="mt-12 md:mt-0" />

      <div className="flex-1 flex flex-col items-center justify-center relative z-10 overflow-y-auto md:overflow-visible py-4 md:py-0">
        <FadeIn className="w-full max-w-3xl px-4">
          <BigBox className="p-6 md:p-10 text-center">
            <h2 className="text-teal-400 font-bold text-lg md:text-2xl mb-4 md:mb-6 uppercase tracking-wider">Etapas de Implementação</h2>
            <p className="text-sm md:text-lg lg:text-xl xl:text-2xl font-light text-gray-200 leading-relaxed">
              Plano de ação para consolidação do núcleo de Tráfego & Tech, com foco em resultado, organização e escala.
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide6;
