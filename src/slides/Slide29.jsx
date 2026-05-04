import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { ShieldCheck, Clock, TrendingDown } from 'lucide-react';

const Slide29 = () => {
  const argumentos = [
    {
      text: '“Entendo… mas esse produto tem maior durabilidade e evita custo depois.”',
      icon: ShieldCheck,
    },
    {
      text: '“Esse aqui é um investimento que evita retrabalho.”',
      icon: Clock,
    },
    {
      text: '“O barato pode sair caro na sua obra.”',
      icon: TrendingDown,
    },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="OBJEÇÃO: TÁ CARO" hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-6 md:gap-8">
          <BigBox className="p-6 md:p-10 border-red-500/35 bg-red-950/25 w-full text-center space-y-3">
            <p className="text-lg md:text-2xl font-light text-gray-100 leading-relaxed">
              O cliente não está dizendo que é caro
            </p>
            <p className="text-lg md:text-2xl font-semibold text-red-200 leading-relaxed">
              Ele está dizendo que não viu valor suficiente
            </p>
          </BigBox>
          
          <div className="grid grid-cols-1 gap-4 w-full">
            {argumentos.map((arg, index) => (
              <BigBox key={index} className="p-6 border-red-500/30 bg-red-900/10 flex items-center gap-6 group hover:bg-red-900/20 transition-all">
                <div className="p-3 bg-red-500/20 rounded-full group-hover:scale-110 transition-transform shrink-0">
                  <arg.icon className="text-red-400" size={24} />
                </div>
                <p className="text-lg md:text-2xl font-light text-gray-100 italic leading-relaxed text-left">{arg.text}</p>
              </BigBox>
            ))}
          </div>

          <p className="text-center text-base md:text-xl font-medium text-red-100/90 pt-1">
            Sempre leve para valor, não preço
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide29;
