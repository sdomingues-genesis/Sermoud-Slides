import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { ShieldCheck } from 'lucide-react';

const Slide14 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICAS DE FECHAMENTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-10">
          <BoxIconTitle 
            icon={ShieldCheck} 
            title="FECHAMENTO POR SEGURANÇA" 
            iconBgColor="bg-blue-600"
            className="w-full md:w-2/3"
          />

          <span className="inline-flex rounded-full border border-blue-400/55 bg-blue-500/20 px-4 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-blue-100">
            Para cliente inseguro
          </span>
          
          <div className="w-full space-y-4">
            <BigBox className="p-6 border-blue-500/30 bg-blue-900/10 flex items-center justify-center text-center">
              <p className="text-xl md:text-2xl font-light text-white italic">“Esse aqui é o mais usado”</p>
            </BigBox>
            <BigBox className="p-6 border-blue-500/30 bg-blue-900/10 flex items-center justify-center text-center">
              <p className="text-xl md:text-2xl font-light text-white italic">“É o que os profissionais mais levam”</p>
            </BigBox>
            <BigBox className="p-6 border-blue-500/30 bg-blue-900/10 flex items-center justify-center text-center">
              <p className="text-xl md:text-2xl font-light text-white italic">“Você não vai ter dor de cabeça com esse”</p>
            </BigBox>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide14;
