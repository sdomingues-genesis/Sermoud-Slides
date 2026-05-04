import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { Star, Ban, HeartPulse } from 'lucide-react';

const Slide41 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <BigBox className="p-12 border-yellow-500/50 bg-yellow-900/10 relative flex flex-col items-center gap-10 overflow-hidden">
            <Star className="absolute -top-10 -right-10 text-yellow-500/10" size={300} />
            
            <div className="flex flex-col items-center gap-4">
              <BoxIcon icon={Star} size={80} bgColor="bg-yellow-500/20" iconColor="text-yellow-400" rounded="full" />
              <h2 className="text-yellow-400 font-bold text-4xl tracking-tight uppercase">REGRA DE OURO</h2>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-12 w-full">
              <div className="flex-1 flex flex-col items-center gap-4 opacity-50">
                <Ban size={48} className="text-red-400" />
                <p className="text-2xl font-light text-gray-300 line-through">Não empurre produto</p>
              </div>
              
              <div className="h-px w-12 bg-yellow-500/30 hidden md:block" />

              <div className="flex-1 flex flex-col items-center gap-4">
                <HeartPulse size={64} className="text-blue-500 animate-pulse" />
                <p className="text-3xl font-bold text-white text-center leading-tight">
                  Resolva o problema melhor
                </p>
              </div>
            </div>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide41;
