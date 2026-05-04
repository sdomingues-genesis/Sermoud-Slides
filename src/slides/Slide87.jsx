import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { DollarSign, Heart, ArrowRight } from 'lucide-react';

const Slide87 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"REGRA DE OURO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <BigBox className="p-12 md:p-20 border-amber-500/30 bg-amber-900/10 flex flex-col items-center text-center gap-10 relative overflow-hidden">
            <Heart className="absolute -bottom-10 -right-10 text-amber-500/10" size={240} />
            
            <div className="flex flex-col md:flex-row items-center gap-8 z-10">
              <div className="flex flex-col items-center gap-3">
                <DollarSign size={64} className="text-gray-500 opacity-50" />
                <p className="text-xl font-light text-gray-400 italic line-through decoration-red-500/50">Cliente não volta<br/>pelo <span className="font-bold uppercase tracking-widest">preço</span></p>
              </div>

              <ArrowRight size={48} className="text-amber-500/30 hidden md:block" />

              <div className="flex flex-col items-center gap-3">
                <Heart size={80} className="text-amber-400 animate-pulse" />
                <p className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tighter leading-none">Cliente volta pela <span className="text-amber-400">experiência</span></p>
              </div>
            </div>

            <div className="w-24 h-1 bg-amber-500/30 rounded-full" />
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide87;
