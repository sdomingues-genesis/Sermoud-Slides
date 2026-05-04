import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { ListChecks, Quote } from 'lucide-react';

const Slide15 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICAS DE FECHAMENTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-10">
          <BoxIconTitle 
            icon={ListChecks} 
            title="FECHAMENTO POR RESUMO" 
            iconBgColor="bg-blue-500"
            className="w-full md:w-1/2"
          />

          <span className="inline-flex rounded-full border border-blue-500/55 bg-blue-500/20 px-4 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-blue-500">
            Para organizar a decisão
          </span>
          
          <BigBox className="p-12 border-blue-500/30 bg-blue-500/10 relative">
            <Quote className="absolute top-6 left-6 text-blue-500/20" size={60} />
            <p className="text-2xl md:text-4xl font-light text-gray-100 italic leading-relaxed text-center">
              {'\u201c'}
              Então você precisa de X, para resolver Y…
              <br />
              <span className="text-blue-500 font-medium mt-4 block">esse aqui atende perfeitamente."</span>
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide15;
