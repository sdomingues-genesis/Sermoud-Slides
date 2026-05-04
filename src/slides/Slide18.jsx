import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxTopIcon from '../styles/structure/BoxTopIcon';
import { Brain, HeartHandshake } from 'lucide-react';

const Slide18 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="MENTALIDADE DO FECHAMENTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4">
          <BoxTopIcon 
            icon={Brain}
            iconBgColor="bg-blue-600"
            boxBgColor="bg-blue-900/20"
            title="Foco no Cliente"
            description={
              <div className="space-y-8 py-4">
                <div className="flex items-center justify-center gap-4 text-2xl md:text-3xl font-light text-gray-300">
                  <span className="line-through opacity-50">Fechar não é pressionar</span>
                </div>
                
                <div className="flex flex-col items-center gap-4">
                  <HeartHandshake className="text-blue-400" size={64} />
                  <p className="text-3xl md:text-4xl font-bold text-white text-center leading-tight">
                    Fechar é ajudar o cliente a decidir
                  </p>
                </div>
              </div>
            }
          />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide18;
