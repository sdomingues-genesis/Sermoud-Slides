import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { BookOpen, Play, Wrench, AlertCircle } from 'lucide-react';

const Slide136 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CONCEITO PRINCIPAL"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={BookOpen} 
            title="Saber não é suficiente. É preciso saber aplicar." 
            iconBgColor="bg-blue-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <BigBox className="p-10 border-blue-500/30 bg-blue-900/10 flex flex-col items-center text-center gap-6 group">
              <Play className="text-blue-400 group-hover:scale-110 transition-transform" size={56} />
              <p className="text-2xl font-light text-gray-100 leading-tight">
                O conhecimento só tem valor quando entra em <span className="text-blue-400 font-bold uppercase">Ação</span>.
              </p>
            </BigBox>

            <BigBox className="p-10 border-red-500/30 bg-red-900/10 flex flex-col items-center text-center gap-6 opacity-80">
              <AlertCircle className="text-red-400" size={56} />
              <p className="text-xl font-light text-gray-200 leading-tight italic">
                Treinamento sem prática <span className="text-red-400 font-bold uppercase">não gera resultado</span>.
              </p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide136;
