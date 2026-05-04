import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Split } from 'lucide-react';

const Slide11 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICAS DE FECHAMENTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-10">
          <BoxIconTitle 
            icon={Split} 
            title="FECHAMENTO POR OPÇÃO" 
            iconBgColor="bg-purple-600"
            className="w-full md:w-2/3"
          />

          <span className="inline-flex rounded-full border border-purple-400/55 bg-purple-500/20 px-4 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-purple-100">
            Para cliente indeciso
          </span>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <BigBox className="p-8 border-purple-500/30 bg-purple-900/10 flex items-center justify-center text-center">
              <p className="text-xl md:text-2xl font-light text-white italic">“Prefere esse ou esse?”</p>
            </BigBox>
            
            <BigBox className="p-8 border-purple-500/30 bg-purple-900/10 flex items-center justify-center text-center">
              <p className="text-xl md:text-2xl font-light text-white italic">“Você quer o básico ou o mais completo?”</p>
            </BigBox>
          </div>

          <BigBox className="p-6 md:p-8 border-purple-500/30 bg-purple-900/20 w-full text-center">
            <p className="text-base md:text-xl font-light text-gray-100 leading-relaxed">
              Aqui você tira o &quot;se vai comprar&quot; e leva para &quot;qual vai escolher&quot;
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide11;
