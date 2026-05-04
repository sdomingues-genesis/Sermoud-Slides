import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Quote } from 'lucide-react';

const Slide67 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"FRASE DE IMPACTO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <BigBox className="p-12 md:p-20 border-blue-500/30 bg-blue-900/10 flex flex-col items-center text-center gap-8 relative overflow-hidden">
            <Quote className="absolute top-6 left-6 text-blue-500/10" size={120} />
            
            <p className="text-2xl md:text-4xl lg:text-5xl font-light text-gray-100 leading-tight z-10">
              "Venda não acontece por <span className="text-blue-400 font-bold uppercase tracking-tighter">sorte</span>.<br/>
              Acontece por <span className="text-blue-400 font-bold uppercase tracking-tighter">visão</span>."
            </p>

            <div className="w-24 h-1 bg-blue-500/30 rounded-full" />
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide67;
