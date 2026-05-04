import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Quote, UserX, UserCheck } from 'lucide-react';

const Slide46 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <BigBox className="p-16 border-green-500/50 bg-green-900/20 relative flex flex-col items-center gap-12">
            <Quote className="absolute top-8 left-8 text-green-500/20" size={100} />
            
            <div className="flex items-center gap-16">
              <div className="flex flex-col items-center gap-4 opacity-40">
                <UserX size={64} className="text-gray-400" />
                <span className="text-xs uppercase tracking-widest">Atendimento Simples</span>
              </div>
              <div className="h-px w-24 bg-green-500/30" />
              <div className="flex flex-col items-center gap-4">
                <UserCheck size={80} className="text-green-400" />
                <span className="text-xs uppercase tracking-widest font-bold text-green-400">Orientação Consultiva</span>
              </div>
            </div>

            <p className="text-3xl md:text-5xl font-light text-white italic leading-tight text-center max-w-2xl">
              {'\u201c'}
              Quem só atende, vende pouco.
              <br />
              <span className="text-green-400 font-bold not-italic mt-4 block">Quem orienta, vende mais.</span>
              {'\u201d'}
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide46;
