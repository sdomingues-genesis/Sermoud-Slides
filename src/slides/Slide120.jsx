import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Dumbbell, Target, ClipboardList, TrendingUp, Rocket } from 'lucide-react';

const Slide120 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"EXERCÍCIO PRÁTICO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Dumbbell} 
            title="Performance com Consciência" 
            iconBgColor="bg-orange-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BigBox className="p-6 border-orange-500/20 bg-orange-900/5 flex flex-col items-center text-center gap-4">
              <Target className="text-orange-400" size={32} />
              <h4 className="font-bold text-orange-500 uppercase tracking-widest text-xs">Passo 1</h4>
              <p className="text-lg font-light text-gray-200">Definir meta pessoal</p>
            </BigBox>

            <BigBox className="p-6 border-orange-500/20 bg-orange-900/5 flex flex-col items-center text-center gap-4">
              <ClipboardList className="text-orange-400" size={32} />
              <h4 className="font-bold text-orange-500 uppercase tracking-widest text-xs">Passo 2</h4>
              <p className="text-lg font-light text-gray-200">Anotar resultado diário</p>
            </BigBox>

            <BigBox className="p-6 border-orange-500/20 bg-orange-900/5 flex flex-col items-center text-center gap-4">
              <TrendingUp className="text-orange-400" size={32} />
              <h4 className="font-bold text-orange-500 uppercase tracking-widest text-xs">Passo 3</h4>
              <p className="text-lg font-light text-gray-200">Avaliar evolução semanal</p>
            </BigBox>
          </div>

          <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex items-center justify-center gap-4">
            <Rocket className="text-blue-500" size={32} />
            <p className="text-xl font-bold text-blue-500 uppercase tracking-tighter">
              Consciência gera performance
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide120;
