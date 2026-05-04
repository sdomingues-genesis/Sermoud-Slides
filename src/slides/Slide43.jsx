import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Clock, AlertTriangle } from 'lucide-react';

const Slide43 = () => {
  const momentos = [
    'Depois que entendeu a necessidade',
    'Durante explicação do produto',
    'Antes do fechamento',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TIMING CERTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-6 md:gap-8">
          <BoxIconTitle
            icon={Clock}
            title="O momento certo de oferecer:"
            iconBgColor="bg-blue-600"
            className="w-full md:w-2/3"
          />

          <div className="w-full space-y-4">
            {momentos.map((texto, index) => (
              <div
                key={index}
                className="flex items-center gap-6 bg-white/5 p-6 rounded-2xl border-l-4 border-blue-500/50 hover:bg-blue-500/10 transition-all"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 font-bold">
                  {index + 1}
                </div>
                <p className="text-lg md:text-2xl font-light text-gray-100">{texto}</p>
              </div>
            ))}
          </div>

          <BigBox className="p-5 md:p-6 border-amber-500/40 bg-amber-950/30 w-full flex items-start gap-4">
            <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={28} />
            <p className="text-base md:text-lg font-medium text-amber-100 leading-relaxed">
              Nunca no final seco (parece empurrar)
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide43;
