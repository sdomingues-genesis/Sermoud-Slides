import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { XCircle, CheckCircle, HeartHandshake, ArrowRightCircle } from 'lucide-react';

const Slide70 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"MUDANÇA DE MENTALIDADE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-6 border-red-500/30 bg-red-900/10 flex items-center gap-4">
              <BoxIcon icon={XCircle} size={40} iconColor="text-red-400" bgColor="bg-red-500/10" />
              <p className="text-lg font-light text-gray-300 italic">"Atendi, acabou" → <span className="text-red-400 font-bold uppercase">errado</span></p>
            </BigBox>

            <BigBox className="p-6 border-emerald-500/30 bg-emerald-900/10 flex items-center gap-4">
              <BoxIcon icon={CheckCircle} size={40} iconColor="text-emerald-400" bgColor="bg-emerald-500/10" />
              <p className="text-lg font-light text-gray-100 italic">"Atendi, agora começo um relacionamento" → <span className="text-emerald-400 font-bold uppercase">correto</span></p>
            </BigBox>
          </div>

          <BigBox className="p-10 border-blue-500/20 bg-blue-900/5 flex flex-col items-center text-center gap-6">
            <HeartHandshake className="text-blue-400" size={64} />
            <div className="flex flex-col gap-2">
              <p className="text-2xl font-bold text-white uppercase tracking-tighter">Venda não termina no caixa</p>
              <div className="flex items-center justify-center gap-3 text-blue-400">
                <span className="text-lg font-light">Venda continua depois</span>
                <ArrowRightCircle size={24} />
              </div>
            </div>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide70;
