import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Target } from 'lucide-react';

const Slide10 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICAS DE FECHAMENTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-10">
          <BoxIconTitle 
            icon={Target} 
            title="FECHAMENTO DIRETO" 
            iconBgColor="bg-orange-600"
            className="w-full md:w-2/3"
          />

          <span className="inline-flex rounded-full border border-orange-400/55 bg-orange-500/20 px-4 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-orange-100">
            Para cliente decidido
          </span>
          
          <div className="w-full space-y-6">
            <BigBox className="p-8 border-orange-500/30 bg-orange-900/10 flex items-center justify-center">
              <p className="text-2xl md:text-4xl font-light text-white italic">“Vamos levar esse então?”</p>
            </BigBox>
            
            <BigBox className="p-8 border-orange-500/30 bg-orange-900/10 flex items-center justify-center">
              <p className="text-2xl md:text-4xl font-light text-white italic">“Posso separar pra você?”</p>
            </BigBox>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide10;
