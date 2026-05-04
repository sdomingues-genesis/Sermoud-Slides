import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Clock, Target, Zap, TrendingUp } from 'lucide-react';

const Slide98 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CONCEITO PRINCIPAL"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Clock} 
            title="Produzir vs. Estar Ocupado" 
            iconBgColor="bg-emerald-600"
          />

          <BigBox className="p-8 border-red-500/20 bg-red-900/5 text-center">
            <p className="text-xl md:text-2xl font-light text-gray-300 italic">
              Estar ocupado <span className="text-red-400 font-bold uppercase">não significa</span> estar produzindo.
            </p>
          </BigBox>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col items-center text-center gap-4">
              <Target className="text-emerald-400" size={40} />
              <p className="text-xl font-bold text-gray-100 uppercase tracking-tight">Produzir é gerar resultado</p>
            </BigBox>

            <BigBox className="p-8 border-blue-500/30 bg-blue-900/10 flex flex-col items-center text-center gap-4">
              <Zap className="text-blue-400" size={40} />
              <p className="text-xl font-bold text-gray-100 uppercase tracking-tight">Produtividade = Tempo + Foco + Ação</p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide98;
