import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Quote, UserX, UserCheck } from 'lucide-react';

const Slide20 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <BigBox className="p-16 border-blue-500/50 bg-blue-500/20 relative flex flex-col items-center gap-12">
            <Quote className="absolute top-8 left-8 text-blue-500/20" size={100} />
            
            <div className="flex items-center gap-16">
              <div className="flex flex-col items-center gap-4 opacity-40">
                <UserX size={64} className="text-red-400" />
                <span className="text-xs uppercase tracking-widest">Atendimento</span>
              </div>
              <div className="h-px w-24 bg-blue-500/30" />
              <div className="flex flex-col items-center gap-4">
                <UserCheck size={80} className="text-blue-500" />
                <span className="text-xs uppercase tracking-widest font-bold text-blue-500">Fechamento</span>
              </div>
            </div>

            <p className="text-3xl md:text-5xl font-light text-white italic leading-tight text-center max-w-2xl">
              {'\u201c'}
              Quem não fecha venda…
              <br />
              <span className="text-blue-500 font-bold not-italic mt-4 block">só atende cliente.</span>
              {'\u201d'}
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide20;
