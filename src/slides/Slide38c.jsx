import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { User, Sparkles } from 'lucide-react';

const Slide38c = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="MUDANÇA DE MENTALIDADE" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col gap-6 md:gap-8">
          <BigBox className="p-8 md:p-10 border-amber-500/30 bg-amber-950/20 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="p-4 rounded-2xl bg-amber-500/15 shrink-0">
              <User className="text-amber-300" size={44} />
            </div>
            <div className="space-y-2">
              <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-amber-400/90">
                Vendedor comum
              </p>
              <p className="text-xl md:text-3xl font-light text-gray-200 italic leading-relaxed">
                “Já atendi, acabou”
              </p>
            </div>
          </BigBox>

          <BigBox className="p-8 md:p-10 border-blue-500/35 bg-blue-500/20 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="p-4 rounded-2xl bg-blue-500/20 shrink-0">
              <Sparkles className="text-blue-500" size={44} />
            </div>
            <div className="space-y-2">
              <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-blue-500/90">
                Vendedor profissional
              </p>
              <p className="text-xl md:text-3xl font-light text-white italic leading-relaxed">
                “O que mais resolve o problema desse cliente?”
              </p>
            </div>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide38c;
