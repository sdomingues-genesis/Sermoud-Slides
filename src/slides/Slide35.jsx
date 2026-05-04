import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { Target, Trophy, UserCheck } from 'lucide-react';

const Slide35 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="OBJETIVO FINAL" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="flex flex-col items-center gap-4 opacity-40">
              <BoxIcon icon={Target} size={100} bgColor="bg-red-500/10" iconColor="text-red-400" rounded="full" />
              <p className="text-xl font-light text-gray-400 line-through">Não é ganhar discussão</p>
            </div>

            <div className="hidden md:block h-px w-24 bg-blue-500/30" />

            <div className="flex flex-col items-center gap-6">
              <div className="relative">
                <BoxIcon icon={Trophy} size={140} bgColor="bg-blue-500/20" iconColor="text-blue-500" rounded="full" />
                <UserCheck className="absolute -bottom-2 -right-2 text-white bg-blue-500 rounded-full p-2" size={48} />
              </div>
              <p className="text-4xl md:text-6xl font-bold text-white tracking-tighter uppercase">É ganhar a venda</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide35;
