import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { HelpCircle } from 'lucide-react';

const Slide33 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICA EXTRA — DEVOLVER PERGUNTA" hasBg={true} boxBgColor="bg-purple-900/50" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-8">
          <BigBox className="p-6 md:p-10 border-purple-500/35 bg-purple-900/15 w-full flex flex-col items-center gap-6 text-center">
            <HelpCircle className="text-purple-400" size={44} />
            <p className="text-xl md:text-3xl font-light text-white italic leading-relaxed">
              “Quando você diz que está caro… comparando com o quê?”
            </p>
          </BigBox>
          <p className="text-center text-base md:text-lg font-medium text-purple-100/90">
            Isso faz o cliente refletir
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide33;
