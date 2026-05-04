import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { HelpCircle } from 'lucide-react';

const Slide30 = () => {
  const frases = [
    '“Perfeito, é importante decidir com segurança… o que você gostaria de avaliar melhor?”',
    '“Tem alguma dúvida que eu posso te ajudar a esclarecer?”',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="OBJEÇÃO: VOU PENSAR" hasBg={true} boxBgColor="bg-blue-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-6 md:gap-8">
          <BigBox className="p-5 md:p-6 border-blue-500/35 bg-blue-950/25 w-full text-center">
            <p className="text-base md:text-lg font-medium text-blue-100/95 uppercase tracking-wide">
              Tradução: insegurança ou falta de clareza
            </p>
          </BigBox>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
            {frases.map((frase, index) => (
              <BigBox
                key={index}
                className="p-6 md:p-8 border-blue-500/30 bg-blue-900/10 flex flex-col items-center gap-4 text-center"
              >
                <HelpCircle className="text-blue-400 shrink-0" size={32} />
                <p className="text-lg md:text-xl font-light text-white italic leading-relaxed">{frase}</p>
              </BigBox>
            ))}
          </div>

          <p className="text-center text-base md:text-lg font-medium text-blue-100/90">
            Faça o cliente falar o real motivo
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide30;
