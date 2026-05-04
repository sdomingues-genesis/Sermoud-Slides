import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { HeartHandshake, Zap, RefreshCcw, Star } from 'lucide-react';

const Slide84 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CONCEITO PRINCIPAL"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={HeartHandshake} 
            title="Pós-Venda: Ouro Puro" 
            iconBgColor="bg-purple-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-8 border-red-500/20 bg-red-900/5 flex flex-col items-center text-center gap-4">
              <p className="text-xl font-light text-gray-400 italic line-through decoration-red-500/50">Venda termina no pagamento</p>
            </BigBox>

            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col items-center text-center gap-4">
              <p className="text-xl font-bold text-emerald-100 uppercase tracking-tight">Venda começa depois do pagamento</p>
            </BigBox>
          </div>

          <BigBox className="p-10 border-purple-500/30 bg-purple-900/10 flex items-center justify-center gap-6">
            <Star className="text-purple-400 shrink-0 animate-pulse" size={40} />
            <p className="text-2xl md:text-3xl font-light text-gray-100 text-center leading-tight">
              O pós-venda transforma <span className="text-purple-400 font-bold">uma venda em várias</span>.
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide84;
