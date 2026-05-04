import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { UserPlus, Star, HeartHandshake } from 'lucide-react';

const Slide38b = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="CONCEITO PRINCIPAL" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <div className="flex flex-col md:flex-row items-stretch justify-center gap-8">
            <BigBox className="flex-1 p-8 flex flex-col items-center text-center gap-6 border-red-500/30 bg-red-900/10 opacity-60">
              <BoxIcon icon={UserPlus} size={64} bgColor="bg-red-500/10" iconColor="text-red-400" rounded="full" />
              <p className="text-xl font-light text-gray-400 line-through">Não é vender mais produtos</p>
            </BigBox>

            <div className="flex items-center justify-center">
              <HeartHandshake className="text-blue-500 hidden md:block" size={48} />
            </div>

            <BigBox className="flex-1 p-8 flex flex-col items-center text-center gap-6 border-blue-500/50 bg-blue-500/20 shadow-2xl shadow-blue-500/10">
              <BoxIcon icon={Star} size={80} bgColor="bg-blue-500/20" iconColor="text-blue-500" rounded="full" className="animate-pulse" />
              <p className="text-2xl md:text-3xl font-bold text-white leading-tight">
                É vender melhor para o mesmo cliente
              </p>
            </BigBox>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide38b;
