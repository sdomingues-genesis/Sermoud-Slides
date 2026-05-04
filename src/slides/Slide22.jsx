import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { HelpCircle, ShieldAlert, MessageSquare } from 'lucide-react';

const Slide22 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="CONCEITO PRINCIPAL" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BigBox className="p-6 flex flex-col items-center text-center gap-4 border-red-500/50 bg-red-900/20">
              <BoxIcon icon={ShieldAlert} size={60} bgColor="bg-red-500/20" iconColor="text-red-400" rounded="full" />
              <p className="text-sm md:text-lg font-light text-gray-200 leading-relaxed">
                Objeção não é rejeição.
              </p>
            </BigBox>
            
            <BigBox className="p-6 flex flex-col items-center text-center gap-4 border-blue-500/50 bg-blue-900/20">
              <BoxIcon icon={HelpCircle} size={60} bgColor="bg-blue-500/20" iconColor="text-blue-400" rounded="full" />
              <p className="text-sm md:text-lg font-light text-gray-200 leading-relaxed">
                Objeção é dúvida, medo ou insegurança.
              </p>
            </BigBox>
            
            <BigBox className="p-6 flex flex-col items-center text-center gap-4 border-green-500/50 bg-green-900/20">
              <BoxIcon icon={MessageSquare} size={60} bgColor="bg-green-500/20" iconColor="text-green-400" rounded="full" />
              <p className="text-sm md:text-lg font-light text-gray-200 leading-relaxed">
                Se o cliente respondeu → ele ainda está na negociação.
              </p>
            </BigBox>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide22;
