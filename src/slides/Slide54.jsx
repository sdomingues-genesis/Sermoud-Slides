import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Lightbulb, Target, Brain } from 'lucide-react';

const Slide54 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CONCEITO PRINCIPAL"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col gap-6">
          <BoxIconTitle 
            icon={Lightbulb} 
            title="Venda com Estratégia" 
            iconBgColor="bg-blue-600"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <BigBox className="p-6 border-blue-500/30 bg-blue-900/10 flex flex-col gap-3">
              <div className="flex items-center gap-3 text-blue-400">
                <Target size={24} />
                <span className="font-bold uppercase tracking-wider text-sm">Objetivo</span>
              </div>
              <p className="text-lg font-light text-gray-200">
                Não basta apenas vender, é preciso vender com estratégia.
              </p>
            </BigBox>

            <BigBox className="p-6 border-blue-500/30 bg-blue-500/10 flex flex-col gap-3">
              <div className="flex items-center gap-3 text-blue-500">
                <Brain size={24} />
                <span className="font-bold uppercase tracking-wider text-sm">Mindset</span>
              </div>
              <p className="text-lg font-light text-gray-200">
                Vendedor inteligente não trabalha no automático — ele pensa o negócio.
              </p>
            </BigBox>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide54;
