import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Zap, Target, Brain } from 'lucide-react';

const Slide45c = () => {
  const linhas = [
    {
      text: 'Cada cliente é uma oportunidade completa',
      icon: Target,
    },
    {
      text: 'Não é vender mais caro',
      icon: Zap,
    },
    {
      text: 'É vender mais inteligente',
      icon: Brain,
    },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="MENTALIDADE DE ALTA PERFORMANCE" hasBg={true} boxBgColor="bg-indigo-900/55" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col gap-6 md:gap-8 items-center">
          <BoxIconTitle
            icon={Zap}
            title="Mindset"
            iconBgColor="bg-indigo-600"
            className="w-full md:w-2/3"
          />

          <div className="w-full flex flex-col gap-4 md:gap-5">
            {linhas.map((linha, index) => (
              <BigBox
                key={index}
                className="p-6 md:p-8 flex items-center gap-5 border-indigo-500/35 bg-indigo-950/25 hover:bg-indigo-900/20 transition-all"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
                  <linha.icon className="text-indigo-300" size={28} />
                </div>
                <p className="text-lg md:text-2xl font-light text-gray-100 leading-snug">{linha.text}</p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide45c;
