import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { MessageSquare, CheckCircle2 } from 'lucide-react';

const Slide27 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICA CORRETA" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-10">
          <BoxIconTitle 
            icon={MessageSquare} 
            title="PASSO 3: RESPONDER" 
            iconBgColor="bg-orange-600"
            className="w-full md:w-2/3"
          />

          <BigBox className="p-12 border-orange-500/30 bg-orange-900/10 flex flex-col items-center gap-8 w-full">
            <div className="flex items-center gap-4 text-orange-400">
              <CheckCircle2 size={40} />
              <h3 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter">RESPONDER</h3>
            </div>
            <p className="text-2xl md:text-3xl font-light text-gray-200 text-center leading-relaxed">
              Traga argumento com segurança
            </p>
          </BigBox>
          
          <BigBox className="p-5 md:p-6 border-orange-500/30 bg-orange-900/10 w-full max-w-xl mx-auto">
            <p className="text-lg md:text-2xl font-light text-white italic text-center leading-relaxed">
              “Deixa eu te explicar um ponto importante…”
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide27;
