import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { PartyPopper, CheckCircle2, Rocket, Sparkles } from 'lucide-react';

const Slide151 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"ENCERRAMENTO"} hasBg={true} boxBgColor="bg-blue-500/80" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={1000} className="relative z-10 w-full max-w-4xl px-4">
          <BigBox className="p-12 md:p-16 border-blue-500/50 bg-blue-500/20 relative flex flex-col items-center gap-8 overflow-hidden">
            <div className="absolute -top-10 -right-10 opacity-10">
              <PartyPopper size={300} className="text-blue-500 rotate-12" />
            </div>

            <div className="w-24 h-24 rounded-full bg-blue-500/20 flex items-center justify-center">
              <CheckCircle2 size={64} className="text-blue-500 animate-bounce" />
            </div>

            <div className="space-y-6 text-center relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tighter">
                Parabéns!
              </h2>
              <p className="text-xl md:text-2xl font-light text-gray-200 max-w-2xl mx-auto leading-relaxed">
                Você concluiu todos os módulos práticos e está preparado para elevar seus resultados.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-4 px-8 py-4 bg-blue-500/30 rounded-2xl border border-blue-500/50 group hover:bg-blue-500/50 transition-all cursor-pointer">
              <Rocket className="text-blue-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              <span className="text-lg font-bold text-white uppercase tracking-widest">
                Vamos aplicar na prática!
              </span>
              <Sparkles className="text-blue-500 animate-pulse" />
            </div>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide151;
