import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { UserPlus, TrendingUp, Wallet } from 'lucide-react';

const Slide69 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CONCEITO PRINCIPAL"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-8 border-red-500/20 bg-red-900/5 flex flex-col items-center text-center gap-4">
              <UserPlus className="text-red-400" size={48} />
              <p className="text-xl font-light text-gray-300">Cliente novo custa <span className="text-red-400 font-bold uppercase">caro</span></p>
            </BigBox>

            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col items-center text-center gap-4">
              <TrendingUp className="text-emerald-400" size={48} />
              <p className="text-xl font-light text-gray-100">Cliente recorrente gera <span className="text-emerald-400 font-bold uppercase">lucro</span></p>
            </BigBox>
          </div>

          <BigBox className="p-8 border-blue-500/30 bg-blue-900/10 flex items-center justify-center gap-6">
            <Wallet className="text-blue-400 shrink-0" size={40} />
            <p className="text-2xl font-light text-gray-100 text-center leading-tight">
              Quem tem carteira, <span className="text-blue-400 font-bold">não depende do movimento da loja.</span>
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide69;
