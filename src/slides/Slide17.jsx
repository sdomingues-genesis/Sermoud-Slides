import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { Sparkles, CheckCircle } from 'lucide-react';

const Slide17 = () => {
  const frases = [
    '“Esse resolve exatamente o seu problema.”',
    '“É o melhor custo-benefício pra você.”',
    '“Pode levar tranquilo.”',
    '“Se fosse pra mim, eu levaria esse.”',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="FRASES PODEROSAS" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {frases.map((frase, index) => (
              <BigBox key={index} className="p-6 flex flex-col gap-4 border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 transition-all relative group">
                <Sparkles className="absolute top-4 right-4 text-blue-500/20 group-hover:text-blue-500/40 transition-colors" size={24} />
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-blue-500" size={20} />
                  <span className="text-blue-500 font-bold uppercase text-xs tracking-widest">Impacto</span>
                </div>
                <p className="text-xl font-light text-white italic leading-relaxed">
                  {frase}
                </p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide17;
