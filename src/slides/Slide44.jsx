import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { MessageSquare, UserX, Layers, DollarSign } from 'lucide-react';

const Slide44 = () => {
  const erros = [
    { text: 'Não sugerir nada', icon: MessageSquare },
    { text: 'Ter medo de parecer insistente', icon: UserX },
    { text: 'Oferecer sem contexto', icon: Layers },
    { text: 'Falar só preço', icon: DollarSign },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="ERROS QUE MATAM O TICKET MÉDIO" hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {erros.map((erro, index) => (
              <BigBox
                key={index}
                className="p-6 md:p-8 flex flex-col items-center text-center gap-5 border-red-500/30 bg-red-900/10 hover:bg-red-900/20 transition-all group"
              >
                <BoxIcon
                  icon={erro.icon}
                  size={56}
                  bgColor="bg-red-500/10"
                  iconColor="text-red-400"
                  rounded="full"
                  className="group-hover:scale-110 transition-transform"
                />
                <p className="text-lg md:text-xl font-light text-gray-200 leading-snug">{erro.text}</p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide44;
