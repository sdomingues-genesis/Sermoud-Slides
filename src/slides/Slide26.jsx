import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Heart, Quote, CheckCircle2 } from 'lucide-react';

const Slide26 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICA CORRETA" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-10">
          <BoxIconTitle 
            icon={Heart} 
            title="PASSO 2: VALIDAR" 
            iconBgColor="bg-blue-600"
            className="w-full md:w-2/3"
          />

          <BigBox className="p-12 border-blue-500/30 bg-blue-900/10 flex flex-col items-center gap-8 w-full">
            <div className="flex items-center gap-4 text-blue-400">
              <CheckCircle2 size={40} />
              <h3 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter">VALIDAR</h3>
            </div>
            <p className="text-2xl md:text-3xl font-light text-gray-200 text-center leading-relaxed">
              Mostre que entendeu
            </p>
          </BigBox>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <BigBox className="p-10 border-blue-500/30 bg-blue-900/10 relative group">
              <Quote className="absolute top-4 left-4 text-blue-500/20" size={40} />
              <p className="text-2xl md:text-3xl font-light text-white italic text-center">
                “Faz sentido o que você está falando…”
              </p>
            </BigBox>
            
            <BigBox className="p-10 border-blue-500/30 bg-blue-900/10 relative group">
              <Quote className="absolute top-4 left-4 text-blue-500/20" size={40} />
              <p className="text-2xl md:text-3xl font-light text-white italic text-center">
                “Entendo sua preocupação…”
              </p>
            </BigBox>
          </div>

          <p className="text-center text-base md:text-lg font-light text-blue-100/90 pt-2">
            Isso quebra resistência
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide26;
