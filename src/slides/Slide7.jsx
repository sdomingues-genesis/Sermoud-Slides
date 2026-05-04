import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { Star } from 'lucide-react';

const Slide7 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <BigBox className="p-12 flex flex-col items-center text-center gap-8 border-yellow-500/50 bg-yellow-900/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Star size={200} />
            </div>
            
            <BoxIcon icon={Star} size={80} bgColor="bg-yellow-500/20" iconColor="text-yellow-400" rounded="full" />
            
            <div className="space-y-4">
              <h2 className="text-yellow-400 font-bold text-4xl tracking-tight uppercase">REGRA DE OURO</h2>
              <p className="text-2xl md:text-4xl font-light text-white leading-tight max-w-2xl">
                Quem pergunta mais sobre o produto, já está perto da decisão.
              </p>
            </div>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide7;
