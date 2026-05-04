import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { MessageSquare, ShieldAlert, DollarSign, UserX } from 'lucide-react';

const Slide24 = () => {
  const erros = [
    { text: 'Interromper o cliente', icon: MessageSquare },
    { text: 'Defender o produto', icon: ShieldAlert },
    { text: 'Discutir preço', icon: DollarSign },
    { text: 'Ficar inseguro', icon: UserX },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="ERRO MAIS COMUM DO VENDEDOR" hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {erros.map((erro, index) => (
              <BigBox key={index} className="p-8 flex flex-col items-center text-center gap-6 border-red-500/30 bg-red-900/10 hover:bg-red-900/20 transition-all group">
                <div className="p-4 bg-red-500/20 rounded-2xl group-hover:scale-110 transition-transform">
                  <erro.icon className="text-red-400" size={40} />
                </div>
                <p className="text-xl md:text-2xl font-light text-gray-200">{erro.text}</p>
              </BigBox>
            ))}
          </div>
          <p className="text-center text-lg md:text-2xl font-semibold text-red-200/95 leading-relaxed">
            Isso afasta o cliente
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide24;
