import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Zap } from 'lucide-react';

const Slide13 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICAS DE FECHAMENTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-10">
          <BoxIconTitle 
            icon={Zap} 
            title="FECHAMENTO POR URGÊNCIA" 
            iconBgColor="bg-yellow-600"
            className="w-full md:w-2/3"
          />

          <span className="inline-flex rounded-full border border-yellow-400/55 bg-yellow-500/15 px-4 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-yellow-50">
            Para acelerar decisão
          </span>
          
          <div className="grid grid-cols-1 gap-4 w-full">
            <BigBox className="p-6 border-yellow-500/30 bg-yellow-900/10 flex items-center gap-6">
              <div className="w-2 h-12 bg-yellow-500 rounded-full" />
              <p className="text-xl md:text-2xl font-light text-white italic">“Esse está saindo muito hoje”</p>
            </BigBox>
            <BigBox className="p-6 border-yellow-500/30 bg-yellow-900/10 flex items-center gap-6">
              <div className="w-2 h-12 bg-yellow-500 rounded-full" />
              <p className="text-xl md:text-2xl font-light text-white italic">“Últimas unidades”</p>
            </BigBox>
            <BigBox className="p-6 border-yellow-500/30 bg-yellow-900/10 flex items-center gap-6">
              <div className="w-2 h-12 bg-yellow-500 rounded-full" />
              <p className="text-xl md:text-2xl font-light text-white italic">“Essa promoção termina hoje”</p>
            </BigBox>
          </div>

          <p className="text-center text-sm md:text-base font-medium text-yellow-100/90 pt-2">
            Use com verdade (nunca force)
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide13;
