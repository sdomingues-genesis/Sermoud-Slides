import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { ThumbsUp, UserCircle2, MessageCircle } from 'lucide-react';

const Slide42 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="COMO SUGERIR SEM SER INVASIVO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col gap-5 md:gap-6">
          <BigBox className="p-5 md:p-6 border-blue-500/30 bg-blue-500/15 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-blue-500">
              <ThumbsUp size={28} className="shrink-0" />
              <p className="text-sm md:text-base font-bold uppercase tracking-wide">Use recomendação, não imposição</p>
            </div>
            <p className="text-base md:text-lg font-light text-white italic pl-1 md:pl-10">
              “Eu recomendo esse aqui porque…”
            </p>
          </BigBox>

          <BigBox className="p-5 md:p-6 border-blue-500/30 bg-blue-900/15 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-blue-300">
              <UserCircle2 size={28} className="shrink-0" />
              <p className="text-sm md:text-base font-bold uppercase tracking-wide">Use contexto do cliente</p>
            </div>
            <p className="text-base md:text-lg font-light text-white italic pl-1 md:pl-10">
              “Como é pra obra, esse aqui vale mais a pena”
            </p>
            <p className="text-base md:text-lg font-light text-white italic pl-1 md:pl-10">
              “Como é uso frequente, melhor esse modelo”
            </p>
          </BigBox>

          <BigBox className="p-5 md:p-6 border-purple-500/30 bg-purple-900/15 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-purple-300">
              <MessageCircle size={28} className="shrink-0" />
              <p className="text-sm md:text-base font-bold uppercase tracking-wide">Use linguagem consultiva</p>
            </div>
            <p className="text-center text-base md:text-xl font-medium text-gray-100 pt-1">
              Você não vende — você orienta
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide42;
