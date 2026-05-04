import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { CheckSquare } from 'lucide-react';

const Slide12 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICAS DE FECHAMENTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-10">
          <BoxIconTitle 
            icon={CheckSquare} 
            title="FECHAMENTO ASSUMIDO" 
            iconBgColor="bg-green-600"
            className="w-full md:w-2/3"
          />

          <span className="inline-flex rounded-full border border-green-400/55 bg-green-500/20 px-4 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-green-100">
            Para cliente já engajado
          </span>
          
          <div className="w-full space-y-6">
            <BigBox className="p-8 border-green-500/30 bg-green-900/10 flex items-center justify-center">
              <p className="text-2xl md:text-4xl font-light text-white italic">“Vou separar pra você”</p>
            </BigBox>
            
            <BigBox className="p-8 border-green-500/30 bg-green-900/10 flex items-center justify-center">
              <p className="text-2xl md:text-4xl font-light text-white italic">“Já vou deixar pronto no caixa”</p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide12;
