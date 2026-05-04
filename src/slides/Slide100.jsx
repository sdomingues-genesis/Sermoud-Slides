import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Store, UserX, Zap, Rocket } from 'lucide-react';

const Slide100 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"REALIDADE DA LOJA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-6 border-amber-500/20 bg-amber-900/5 flex items-center gap-5">
              <Store className="text-amber-400 shrink-0" size={32} />
              <p className="text-lg font-light text-gray-200 leading-snug">Movimento nem sempre é constante</p>
            </BigBox>

            <BigBox className="p-6 border-amber-500/20 bg-amber-900/5 flex items-center gap-5">
              <UserX className="text-amber-400 shrink-0" size={32} />
              <p className="text-lg font-light text-gray-200 leading-snug">Nem sempre o cliente vem até você</p>
            </BigBox>
          </div>

          <BigBox className="p-8 border-blue-500/30 bg-blue-900/10 flex flex-col items-center text-center gap-6">
            <Zap className="text-blue-400 animate-pulse" size={48} />
            <p className="text-2xl font-bold text-white uppercase tracking-tighter">
              Por isso, o vendedor precisa ser <span className="text-blue-400">ativo</span>
            </p>
          </BigBox>

          <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex items-center justify-center gap-4">
            <Rocket className="text-blue-500" size={32} />
            <p className="text-xl font-light text-blue-500 italic">
              Se não tem cliente → você se <span className="text-blue-500 font-bold uppercase">prepara</span> para vender mais
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide100;
