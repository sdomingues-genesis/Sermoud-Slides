import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Award, Package, HeartHandshake, Zap } from 'lucide-react';

const Slide92 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"DIFERENCIAL COMPETITIVO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Award} 
            title="Pós-Venda como Estratégia" 
            iconBgColor="bg-indigo-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-6 border-gray-500/20 bg-white/5 flex items-center gap-5">
              <Package className="text-gray-400 shrink-0" size={32} />
              <p className="text-xl font-light text-gray-300">Produto todo mundo vende</p>
            </BigBox>

            <BigBox className="p-6 border-rose-500/20 bg-rose-900/5 flex items-center gap-5">
              <HeartHandshake className="text-rose-400 shrink-0" size={32} />
              <p className="text-xl font-light text-gray-100 italic">Pós-venda quase ninguém faz</p>
            </BigBox>
          </div>

          <BigBox className="p-10 border-indigo-500/30 bg-indigo-900/10 flex flex-col items-center text-center gap-4">
            <Zap className="text-indigo-400 animate-pulse" size={48} />
            <p className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tighter">
              Aqui você se <span className="text-indigo-400 underline underline-offset-8">destaca</span>
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide92;
