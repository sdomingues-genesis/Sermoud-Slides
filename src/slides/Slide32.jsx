import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { DollarSign, Clock, ShieldCheck, Target } from 'lucide-react';

const Slide32 = () => {
  const tipos = [
    { text: 'Preço → não viu valor', icon: DollarSign, color: 'text-red-400', border: 'border-red-500/30' },
    { text: 'Tempo → não priorizou', icon: Clock, color: 'text-blue-400', border: 'border-blue-500/30' },
    { text: 'Confiança → não se sentiu seguro', icon: ShieldCheck, color: 'text-blue-500', border: 'border-blue-500/30' },
    { text: 'Necessidade → não entendeu o problema', icon: Target, color: 'text-purple-400', border: 'border-purple-500/30' },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TIPOS DE OBJEÇÃO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col items-center gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {tipos.map((tipo, index) => (
              <BigBox key={index} className={`p-6 flex items-center gap-6 ${tipo.border} bg-white/5 hover:bg-white/10 transition-all group`}>
                <BoxIcon icon={tipo.icon} size={60} bgColor="bg-white/5" iconColor={tipo.color} rounded="full" className="group-hover:scale-110 transition-transform" />
                <p className="text-xl md:text-2xl font-light text-gray-200 leading-tight">{tipo.text}</p>
              </BigBox>
            ))}
          </div>
          <p className="text-center text-lg md:text-2xl font-semibold text-blue-500/95 max-w-3xl leading-relaxed">
            O vendedor precisa identificar QUAL é
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide32;
