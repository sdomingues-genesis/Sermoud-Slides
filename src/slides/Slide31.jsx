import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Ban, MessageCircle } from 'lucide-react';

const Slide31 = () => {
  const frases = [
    '“Pode ser… mas precisa ver se é a mesma qualidade.”',
    '“Muitas vezes o mais barato não entrega o mesmo resultado.”',
    '“Se for exatamente o mesmo, posso verificar pra você.”',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="OBJEÇÃO: VI MAIS BARATO" hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-5 md:gap-6">
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 w-full">
            <BigBox className="p-4 md:p-5 border-red-500/35 bg-red-900/15 flex items-center gap-3 w-full sm:flex-1 sm:min-w-0">
              <Ban className="text-red-400 shrink-0" size={28} />
              <p className="text-sm md:text-base font-semibold text-red-100 uppercase tracking-wide text-center sm:text-left">
                Nunca confronte
              </p>
            </BigBox>
            <BigBox className="p-4 md:p-5 border-red-500/35 bg-red-900/15 flex items-center gap-3 w-full sm:flex-1 sm:min-w-0">
              <MessageCircle className="text-red-400 shrink-0" size={28} />
              <p className="text-sm md:text-base font-semibold text-red-100 uppercase tracking-wide text-center sm:text-left">
                Nunca diga que o outro está errado
              </p>
            </BigBox>
          </div>

          <div className="w-full space-y-4">
            {frases.map((frase, index) => (
              <BigBox
                key={index}
                className="p-5 md:p-6 border-red-500/30 bg-red-900/10 flex items-center justify-center text-center"
              >
                <p className="text-lg md:text-2xl font-light text-white italic leading-relaxed">{frase}</p>
              </BigBox>
            ))}
          </div>

          <p className="text-center text-base md:text-lg font-medium text-red-100/90 pt-1">
            Traga comparação com inteligência
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide31;
