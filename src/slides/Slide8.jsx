import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const Slide8 = () => {
  const passos = [
    'Entender necessidade',
    'Apresentar solução',
    'Reforçar benefício',
    'Reduzir dúvida',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="COMO CONDUZIR PARA O FECHAMENTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 space-y-6">
          <div className="space-y-3">
            {passos.map((passo, index) => (
              <div key={index} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border-l-4 border-blue-500/50">
                <CheckCircle2 className="text-blue-500" size={24} />
                <p className="text-xl font-light text-gray-200">{passo}</p>
              </div>
            ))}
          </div>
          
          <div className="pt-6">
            <BigBox className="p-6 bg-blue-500 border-none flex items-center justify-center gap-4 animate-pulse">
              <h3 className="text-3xl font-bold text-white uppercase tracking-widest">PEDIR A VENDA</h3>
              <ArrowRight size={32} />
            </BigBox>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide8;
