import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Rocket, UserCheck, RefreshCcw, ArrowRight } from 'lucide-react';

const Slide79 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"VENDEDOR DE ALTA PERFORMANCE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <BigBox className="p-12 md:p-20 border-blue-500/30 bg-blue-500/10 flex flex-col items-center text-center gap-12 relative overflow-hidden">
            <Rocket className="absolute -bottom-10 -left-10 text-blue-500/10 rotate-45" size={200} />
            
            <div className="flex flex-col items-center gap-8 z-10">
              <div className="flex items-center gap-4 text-gray-400">
                <UserCheck size={32} />
                <p className="text-2xl font-light uppercase tracking-widest">Não espera cliente voltar</p>
              </div>

              <div className="w-1 h-12 bg-blue-500/30 rounded-full" />

              <div className="flex flex-col items-center gap-4">
                <RefreshCcw size={80} className="text-blue-500 animate-spin-slow" />
                <p className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tighter leading-none">
                  Faz o cliente <span className="text-blue-500 underline underline-offset-8">voltar</span>
                </p>
              </div>
            </div>

            <div className="w-24 h-1 bg-blue-500/30 rounded-full" />
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide79;
