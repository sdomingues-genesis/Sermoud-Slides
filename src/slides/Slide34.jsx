import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Ban, AlertOctagon, MessageSquare } from 'lucide-react';

const Slide34 = () => {
  const proibidões = [
    { text: '“Mas não está caro”', icon: Ban },
    { text: '“Você está errado”', icon: AlertOctagon },
    { text: '“É isso mesmo”', icon: MessageSquare },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="O QUE NUNCA FAZER" hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-6">
          <div className="space-y-4 w-full">
            {proibidões.map((item, index) => (
              <BigBox
                key={index}
                className="flex items-center justify-center gap-4 bg-red-500/10 p-5 rounded-2xl border border-red-500/25"
              >
                <item.icon className="text-red-400 shrink-0" size={26} />
                <p className="text-xl md:text-2xl font-light text-red-100 italic text-center">{item.text}</p>
              </BigBox>
            ))}
          </div>
          <p className="text-center text-lg md:text-2xl font-semibold text-red-200 pt-2">
            Isso gera resistência imediata
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide34;
