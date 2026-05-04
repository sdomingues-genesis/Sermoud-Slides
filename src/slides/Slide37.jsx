import React from 'react';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Quote, ShieldAlert, Zap } from 'lucide-react';

const Slide37 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-6">
          <p className="text-xs md:text-sm uppercase tracking-widest text-red-300/90 font-semibold text-center">
            Frase de impacto
          </p>
          <BigBox className="p-10 md:p-14 border-red-500/45 bg-red-900/20 relative flex flex-col items-center gap-8 w-full">
            <Quote className="absolute top-6 left-6 text-red-500/20" size={72} />
            <div className="flex items-center gap-12 md:gap-16 flex-wrap justify-center">
              <div className="flex flex-col items-center gap-3">
                <ShieldAlert size={56} className="text-red-400" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-red-400">Objeção</span>
              </div>
              <div className="h-px w-16 md:w-24 bg-red-500/30 hidden sm:block" />
              <div className="flex flex-col items-center gap-3">
                <Zap size={56} className="text-yellow-400 animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-yellow-400">Preparo</span>
              </div>
            </div>
            <p className="text-2xl md:text-4xl font-light text-white italic leading-tight text-center max-w-2xl">
              {'\u201c'}
              Objeção não derruba venda…
              <br />
              <span className="text-red-400 font-bold not-italic mt-3 block uppercase tracking-tighter">
                falta de preparo sim.
              </span>
              {'\u201d'}
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide37;
